import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate } from 'node:timers/promises';
import { startScoreboard } from '../dist/community.js';
import { PUBLIC_RELAY_ORIGIN } from '../dist/providers.js';

const pages = 'https://liaojs2025.github.io';
const local = 'http://127.0.0.1:4173';
const api = PUBLIC_RELAY_ORIGIN + '/api/community';
const seed = 'ad29c54b-8a25-483f-ad7f-87264b5e093c';
const game = { finished:true, country:'jp', edition:'short', seed, history:[] };
const scores = n => Response.json({ views:n+2, completions:n, recent:[], leaderboard:[{nickname:'玩家'+n}] },
  {headers:{'X-Community-Version':'2'}});

function browser(t, origin, respond) {
  const calls = [], renders = [], items = new Map();
  const localStorage = {setItem:(k,v)=>items.set(k,v),removeItem:k=>items.delete(k)};
  const document = Object.assign(new EventTarget(),{hidden:false, panel:true, querySelector:()=>document.panel});
  t.mock.timers.enable({apis:['setTimeout','setInterval']});
  const window = Object.assign(new EventTarget(),{ setInterval });
  for (const [key,value] of Object.entries({window,document,localStorage,location:new URL(origin)})) {
    const old = Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{configurable:true,value});
    t.after(()=>{ if (old) Object.defineProperty(globalThis,key,old); else delete globalThis[key]; });
  }
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    const body = options.body && JSON.parse(options.body);
    calls.push({url,body,method:options.method||'GET',cache:options.cache});
    return respond(url,body);
  });
  const board = startScoreboard((summary,offline,local)=>renders.push([summary?.completions,offline,local]));
  const advance = async ms=>{t.mock.timers.tick(ms);await setImmediate();};
  return {board,items,calls,window,document,advance,last:()=>renders.at(-1)};
}

test('focus, bfcache, tab notifications and visible polling refresh without a new visit',async t=>{
  let n=1;
  const {calls,window,document,advance,last} = browser(t,pages,()=>scores(n));
  await setImmediate();
  assert.deepEqual(last(),[1,false,false]);
  n=2;
  document.hidden=true;
  window.dispatchEvent(new Event('focus'));
  await advance(30000);
  assert.equal(calls.length,1);
  document.hidden=false;
  document.dispatchEvent(new Event('visibilitychange'));
  window.dispatchEvent(new Event('focus'));
  await advance(100);
  assert.deepEqual(last(),[2,false,false]);
  assert.equal(calls.length,2);
  n=3;
  window.dispatchEvent(Object.assign(new Event('pageshow'),{persisted:true}));
  await advance(100);
  assert.deepEqual(last(),[3,false,false]);
  n=4;
  window.dispatchEvent(Object.assign(new Event('storage'),{key:'life-cfo-named-result-outbox-'+seed,newValue:null}));
  await advance(100);
  assert.deepEqual(last(),[4,false,false]);
  n=5;
  document.panel=false;
  await advance(30000);
  assert.equal(calls.length,4);
  document.panel=true;
  await advance(30000);
  assert.deepEqual(last(),[5,false,false]);
  assert.deepEqual(calls.map(c=>c.method),['POST','GET','GET','GET','GET']);
  assert.ok(calls.every(c=>c.url===api && c.cache==='no-store'));
});

test('a refresh during a pending request reads the latest board once the old response arrives',async t=>{
  const slow=Promise.withResolvers();
  const {board,calls,last}=browser(t,PUBLIC_RELAY_ORIGIN,(_,body)=>body?slow.promise:scores(7));
  void board.refresh();
  void board.refresh();
  slow.resolve(scores(6));
  await setImmediate();
  assert.deepEqual(last(),[7,false,false]);
  assert.deepEqual(calls.map(c=>c.method),['POST','GET']);
});

test('throttled visits and finishes leave the board readable and preserve pending scores',async t=>{
  let fail='view', n=4;
  const {board,items,calls,last}=browser(t,pages,(_,body)=>body && body.type===fail ? new Response(null,{status:429}):scores(n));
  await setImmediate();
  assert.deepEqual(last(),[4,true,false]);
  fail='finish';
  await board.refresh();
  assert.deepEqual(last(),[4,false,false]);
  assert.equal(calls[0].body.visit,calls[2].body.visit);
  n=5;
  board.finish(game,'山海');
  await setImmediate();
  assert.deepEqual(last(),[5,true,false]);
  assert.equal(items.size,1);
  fail=null;
  n=6;
  await board.refresh();
  assert.deepEqual(last(),[6,false,false]);
  assert.equal(items.size,0);
  const finishes=calls.filter(c=>c.body?.type==='finish');
  assert.equal(finishes.length,2);
  assert.deepEqual(finishes[0],finishes[1]);
});

test('preview displays the read-only online board by default and never mixes its local results',async t=>{
  let slow,down=false;
  const {board,calls,last,items}=browser(t,local,(url,body)=>{
    if(url!==api)return scores(body?.type==='finish'?4:3);
    if(down)throw new Error('offline');
    return slow?.promise||scores(8);
  });
  await setImmediate();
  assert.deepEqual(last(),[8,false,false]);
  board.finish(game,'本地昵称');
  await setImmediate();
  assert.equal(items.size,0);
  assert.deepEqual(last(),[8,false,false]);
  slow=Promise.withResolvers();
  const reading=board.refresh();
  board.toggle();
  await setImmediate();
  slow.resolve(scores(9));
  await reading;
  assert.deepEqual(last(),[3,false,true]);
  down=true;
  board.toggle();
  await setImmediate();
  assert.deepEqual(last(),[9,true,false]);
  assert.ok(calls.filter(c=>c.url===api).every(c=>c.method==='GET'&&!c.body));
  const writes=calls.filter(c=>c.body);
  assert.deepEqual(writes.map(c=>c.body.type),['view','finish']);
  assert.ok(writes.every(c=>c.url===local+'/api/community'));
});
