import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { ASSET_KEYS } from '../dist/atlas-engine.js';
import { PUBLIC_RELAY_ORIGIN } from '../dist/providers.js';
import { openCommunityDb } from '../scripts/local-community-db.mjs';
import { community } from '../worker/handler.js';

const published = ['https://liaojs2025.github.io', PUBLIC_RELAY_ORIGIN];
const previews = ['http://127.0.0.1:4173', 'http://localhost:4173'];

function service(t, local = false) {
  const db = openCommunityDb(':memory:');
  t.after(() => db.close());
  return (origin, method = 'GET', event) => {
    const headers = new Headers();
    if (origin !== undefined) headers.set('Origin', origin);
    if (method === 'OPTIONS') {
      headers.set('Access-Control-Request-Method', 'POST');
      headers.set('Access-Control-Request-Headers', 'content-type');
    }
    if (event) headers.set('Content-Type', 'application/json');
    const url = (local ? origin : PUBLIC_RELAY_ORIGIN) + '/api/community';
    return community(new Request(url, { method, headers, body: JSON.stringify(event) }), db, local);
  };
}

const view = () => ({ type: 'view', visit: randomUUID() });
const seeds = {
  cash: 'a17a03c8-4962-4cd7-9b54-d2e244b5ea24',
  broad: 'ad29c54b-8a25-483f-ad7f-87264b5e093c',
};
const finish = (visit, nickname, asset = 'cash') => ({
  type: 'finish', visit, nickname, seed: seeds[asset], country: 'us', edition: 'short',
  allocations: Array.from({ length: 10 }, () => ASSET_KEYS.map(key => key === asset ? 100 : 0)),
});

async function play(send, origin, nickname, asset) {
  const preflight = await send(origin, 'OPTIONS');
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), origin);
  assert.match(preflight.headers.get('Access-Control-Allow-Methods'), /\bPOST\b/);
  const event = view();
  assert.equal((await send(origin, 'POST', event)).status, 200);
  const response = await send(origin, 'POST', finish(event.visit, nickname, asset));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), origin);
  return response.json();
}

test('both published sites register scores and all supported readers see one ordered board', async t => {
  const send = service(t);
  await play(send, published[0], '海风', 'broad');
  const board = await play(send, published[1], '雪山', 'cash');
  assert.equal(board.views, 2);
  assert.equal(board.completions, 2);
  assert.deepEqual(board.recent.map(row => row.nickname), ['雪山', '海风']);
  assert.deepEqual(board.leaderboard.map(row => row.nickname), ['海风', '雪山']);
  for (const origin of [...published, ...previews, undefined]) {
    const response = await send(origin);
    assert.equal(response.status, 200, origin);
    assert.equal(response.headers.get('Access-Control-Allow-Origin'), origin ?? null);
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    assert.equal(response.headers.get('Vary'), 'Origin');
    assert.deepEqual(await response.json(), board, origin);
  }
});

test('published service refuses preview writes and write preflights even with a valid visit', async t => {
  const send = service(t);
  const event = view();
  const before = await (await send(published[0], 'POST', event)).json();
  const untrusted = ['null', 'https://example.org', 'http://localhost:4174', 'https://liaojs2025.github.io.example.org'];
  for (const origin of untrusted) assert.equal((await send(origin)).status, 403, origin);
  for (const origin of [...previews, ...untrusted, undefined]) {
    const preflight = await send(origin, 'OPTIONS');
    assert.equal(preflight.status, 403, origin);
    assert.equal(preflight.headers.get('Access-Control-Allow-Methods'), null);
    for (const body of [view(), finish(event.visit, '本地演示')]) {
      const response = await send(origin, 'POST', body);
      assert.equal(response.status, 403, origin);
      assert.equal(response.headers.get('Access-Control-Allow-Origin'), null);
    }
  }
  assert.deepEqual(await (await send()).json(), before);
});

test('both local aliases can submit to preview storage without changing published results', async t => {
  const send = service(t);
  const local = service(t, true);
  const board = await play(send, published[0], '海风');
  await play(local, previews[0], '预览一', 'broad');
  const sandbox = await play(local, previews[1], '预览二');
  assert.equal(sandbox.views, 2);
  assert.equal(sandbox.completions, 2);
  assert.deepEqual(sandbox.recent.map(row => row.nickname), ['预览二', '预览一']);
  for (const origin of previews) {
    assert.deepEqual(await (await local(origin)).json(), sandbox);
    assert.deepEqual(await (await send(origin)).json(), board);
  }
});
