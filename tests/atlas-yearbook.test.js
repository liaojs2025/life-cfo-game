import test from 'node:test';
import assert from 'node:assert/strict';
import { previousEdition, margins, editionContents } from '../dist/yearbook.js';
import { getMarketAssets, historicalAssetReturns } from '../dist/atlas-scenarios.js';

function articles(rows) {
  assert.equal(rows.length,10);
  assert.equal(new Set(rows.map(([title])=>title)).size,10);
  assert.equal(new Set(rows.map(([,source])=>source)).size,10);
  for (const [title,source] of rows) {
    assert.ok(title.trim() && /[\u4e00-\u9fff]/.test(title),title);
    const url = new URL(source);
    assert.equal(url.protocol,'https:');
    assert.ok(!url.username && !url.password && url.pathname!=='/',source);
    assert.doesNotMatch(url.hostname,/wikipedia\.org$|^news\.google\./);
    assert.doesNotMatch(url.pathname,/^\/(?:search|results)\/?$/);
  }
}

test('country pages and Google global news editions only use the year just closed', () => {
  const comments = new Set();
  for (const country of ['us','jp']) {
    for (let year=1986;year<=2025;year++) {
      const ed = previousEdition(country,year+1);
      assert.equal(ed.year,year);
      articles(ed.local);
      const layout = margins(ed);
      assert.ok(layout.includes(year+' · NEWS'));
      assert.equal(ed.keywords.length,3);
      assert.equal(new Set(ed.keywords).size,3);
      comments.add(ed.comment);
      const articleList = editionContents(ed,'headlines');
      assert.doesNotMatch(editionContents(ed,'talk'),/>-0\.0%/);
      assert.equal(articleList.match(/target="_blank" rel="noopener noreferrer"/g).length,10);
      if (year>=2015) {
        articles(ed.global);
        assert.notDeepEqual(ed.local,ed.global);
        assert.match(articleList,/全球热搜/);
      } else assert.doesNotMatch(articleList,/全球热搜/);
      const past = historicalAssetReturns(country,year);
      assert.equal(ed.positive,past.broad>=0);
      assert.deepEqual(ed.assets, getMarketAssets(country,year).filter(a=>a.key!=='cash')
        .map(a=>({name:a.shortLabel,change:past[a.key]})).sort((a,b)=>b.change-a.change));
    }
  }
  assert.equal(comments.size,80);
});

test('the 2009 opening still reports 2008 yen-denominated overseas sectors', () => {
  const talk = year => editionContents(previousEdition('jp',year),'talk');
  assert.match(talk(2009),/海外科技股/);
  assert.doesNotMatch(talk(2009),/日本电机精密/);
  assert.match(talk(2010),/日本电机精密/);
});
