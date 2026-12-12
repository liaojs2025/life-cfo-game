import { COUNTRIES, getMarketAssets, historicalAssetReturns } from './atlas-scenarios.js';
import { esc } from './atlas-charts.js';
import { icon } from './journal-art.js';
import { marketTalk } from './market-talk.js';
import { JAPAN_PRESS } from './press-jp.js';
import { US_PRESS } from './press-us.js';
import { GLOBAL_PRESS } from './press-global.js';

const localPress = { us: US_PRESS, jp: JAPAN_PRESS };
const linkAttrs = 'target="_blank" rel="noopener noreferrer"';

export function previousEdition(country, openingYear) {
  const year = openingYear - 1;
  const returns = historicalAssetReturns(country,year);
  const assets = getMarketAssets(country,year)
    .filter(asset=>asset.key!=='cash')
    .map(asset=>({name:asset.shortLabel, change:returns[asset.key]}))
    .sort((a,b)=>b.change-a.change);
  return { year, country, local:localPress[country][year], global:GLOBAL_PRESS[year],
    ...marketTalk(country,year), assets, positive:returns.broad>=0 };
}

function headlines(edition, worldwide=false) {
  const {country,year,local,global} = edition;
  const rows = worldwide ? global : local;
  const switches = global ? `<div class="press-switch" role="group" aria-label="新闻范围">
    <button data-news-scope="local" aria-pressed="${!worldwide}">${COUNTRIES[country].name}精选</button>
    <button data-news-scope="global" aria-pressed="${worldwide}">全球热搜</button>
  </div>` : '';
  const source = worldwide
    ? `<a href="https://trends.withgoogle.com/year-in-search/${year}/" ${linkAttrs}>Google 年度搜索 ↗</a><br>全球新闻类 · 按搜索热度增幅排序`
    : `${COUNTRIES[country].name}视角 · 编辑选取<br>点击标题可读报道或历史档案`;
  return `${switches}
    <ol class="front-pages">${rows.map(([title,url],i)=>`<li><a ${linkAttrs} href="${esc(url)}" title="${esc(new URL(url).hostname.replace(/^www\./,''))} · 新窗口打开">
      <span aria-hidden="true">${String(i+1).padStart(2,'0')}</span><span>${esc(title)}</span><i aria-hidden="true">↗</i></a></li>`).join('')}</ol>
    <p class="margin-source">${source}</p>`;
}

// Two ink drawings of a reader behind the same folded newspaper.
function newsReader(up) {
  const ears = up ? `<path d="M63 35C43 40 33 26 34 9Q43 23 62 18M103 35C123 40 133 26 132 9Q121 23 104 18" fill="var(--white)"/>
    <path d="M59 36Q43 27 35 39Q42 49 55 48M107 36Q123 27 131 39Q124 49 111 48"/>`
    : `<circle cx="57" cy="25" r="14"/><circle cx="109" cy="25" r="14"/>
       <circle cx="57" cy="25" r="8" fill="var(--paper)"/><circle cx="109" cy="25" r="8" fill="var(--paper)"/>`;
  return `<svg class="news-reader" viewBox="0 0 168 111" aria-hidden="true" fill="var(--brass)" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
    <circle cx="83" cy="55" r="51" stroke="none" fill="var(--medal)"/>
    ${ears}
    <path d="M51 47Q51 14 83 14Q115 14 115 47L123 68L83 86L43 68Z"/>
    <path d="M63 21Q82 8 100 18L80 32L76 26L68 30" stroke="none" fill="var(--white)"/>
    <g fill="var(--white)"><circle cx="68" cy="43" r="11"/><circle cx="98" cy="43" r="11"/></g>
    <path d="M79 42Q83 39 87 42M57 41L49 37M109 41L117 37" fill="none"/>
    <path d="${up?'M64 45Q68 38 72 45M94 45Q98 38 102 45':'M64 42L72 45M94 45L102 42'}" fill="none" stroke-width="3"/>
    <ellipse cx="83" cy="59" rx="18" ry="12" fill="var(--white)"/>
    ${up ? '<path d="M76 55v3m14-3v3" stroke-width="4"/><path d="M78 63Q83 68 88 63" fill="none"/>' :
      '<path d="M77 53Q83 50 89 53Q83 65 77 53" fill="var(--ink)"/><path d="M83 58v4m-5 3q5-5 10 0" fill="none"/>'}
    <path d="M7 101h153M22 106h66m7 0h40" stroke-width="1.4"/>
    <path d="M27 98L19 53L83 71L147 53L139 98L83 103Z" fill="var(--white)"/>
    <path d="M83 71v31M30 65l44 11M31 72l19 5m-18 0l18 5m-17 0l17 5m-16 0l16 5m6-11l18 4m-18 2l18 4M92 76l44-11m-44 28l40-6" fill="none" stroke-width="1.8"/>
    <path d="${up?'M94 87l10-7 8 2 18-11':'M94 81l9 4 10-9 17 6'}" fill="none" stroke="var(--red)" stroke-width="2.6"/>
    <path d="M20 74c-13 3-7 27 6 22q8-6-1-8q6-4-1-7q5-7-4-7M146 74c13 3 7 27-6 22q-8-6 1-8q-6-4 1-7q-5-7 4-7"/>
  </svg>`;
}

function annualMove(change) {
  const percent = 100 * change;
  const digits = percent && Math.abs(percent)<0.05 ? 2 : 1;
  return (percent>0?'+':'') + percent.toFixed(digits) + '%';
}

function stockCorner({keywords,comment,positive,assets,country}) {
  return `${newsReader(positive)}
    <div class="talk-words">${keywords.map(word=>`<b>${esc(word)}</b>`).join('')}</div>
    <blockquote>${esc(comment)}</blockquote>
    <div class="stock-slip">
      <h3>上年收盘簿 <small>${COUNTRIES[country].currency}</small></h3>
      <dl>${assets.map(({name,change})=>`<div><dt>${esc(name)}</dt><dd class="${change<0?'down':'up'}">${annualMove(change)}</dd></div>`).join('')}</dl>
    </div>
    <p class="margin-source">上年资产回报 · 扣费前<br>谈资根据新闻与行情拟写</p>`;
}

export function editionContents(edition,section) {
  return section==='headlines' ? `<div class="press-reader">${headlines(edition)}</div>` : stockCorner(edition);
}

export function margins(edition) {
  const {year,country} = edition;
  return `<div class="margin-actions">
      <button data-margin="headlines">${icon('news')}${year} 热点十条 <span>＋</span></button>
      <button data-margin="talk">${icon('market')}股民茶座 <span>＋</span></button>
    </div>
    <aside class="margin-press" aria-label="上年热点">
      <header><small>${year} · NEWS</small><h2>热点十条</h2></header>
      ${editionContents(edition,'headlines')}
    </aside>
    <aside class="margin-talk" aria-label="上年股民讨论">
      <header><small>${year} · ${country==='us'?'NEW YORK':'TOKYO'}</small><h2>股民茶座</h2></header>
      ${stockCorner(edition)}
    </aside>`;
}

export function switchHeadlines(button,edition) {
  const holder = button.closest('.press-reader');
  const scope = button.dataset.newsScope;
  holder.innerHTML = headlines(edition,scope==='global');
  holder.querySelector('[data-news-scope="'+scope+'"]').focus({preventScroll:true});
}
