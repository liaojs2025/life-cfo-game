// Decorative marks for the main edition. Accessible names come from adjacent text.
const symbols = {
  dice: '<g transform="rotate(-14 12 12)"><rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path stroke-width="3" d="M8 8h.01M12 12h.01M16 16h.01"/></g>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  guide: '<path d="M12 6c-3-2-6-2.5-10-1.5V19c4-1 7-.5 10 1.5 3-2 6-2.5 10-1.5V4.5C18 3.5 15 4 12 6v14"/>',
  trophy: '<path d="M6.5 3h11v6a5.5 5.5 0 0 1-11 0zM6.5 5H2c0 5 1 7 6 7M17.5 5H22c0 5-1 7-6 7M12 15v5m-5 1h10"/>',
  settings: '<path d="M3 7h4m5 0h9M3 17h10m5 0h3"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 6.6M20 4v7h-7"/>',
  ledger: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 3v18m4-13h4m-4 4h4"/>',
  market: '<path d="M3 3v17h18M6 14l5-5 4 3 6-7m-5 0h5v5"/>',
  news: '<path d="M5 4h16v14q0 3-3 3H5q-3 0-3-3V8h3zm0 0v14m4-10h8m-8 4h8m-8 4h3m2 0h3"/>',
  dial: '<path d="M10 3a9 9 0 1 0 11 11H10zM14 2v8h8a10 10 0 0 0-8-8Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
};
export function icon(name) {
  return `<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;
}

export const ornament = `<svg class="ornament" aria-hidden="true" width="112" height="30" viewBox="0 0 112 30" fill="currentColor">
  <path d="M0 15 83 14V16ZM28 9 81 8l5 4-6-2ZM28 21l53 1 5-4-6 2Z"/>
  <path d="m84 15 6-4 6 4-6 4zM102 5l2.8 7.2L112 15l-7.2 2.8L102 25l-2.8-7.2L92 15l7.2-2.8Z"/>
</svg>`;

const pieces = {
  aggressive: `<path d="M17 44c0-8 13-10 14-22-2 6-8 6-10 11l-6-2-1-5 8-10 1-6 6 4c13 2 17 15 16 30z"/>
    <path d="M30 11q18 1 19 29l-3 1q1-23-15-26Z"/>
    <g fill="var(--medal)"><path d="m22 21 5-3q-1 5-5 3M16 28l3-2-1 3zm8 14c0-5 10-8 10-17 3 10-7 14-7 17z"/></g>`,
  conservative: `<path d="M16 15h7v6h5v-6h8v6h5v-6h7v10l-6 5H22l-6-5zm7 17h18l3 12H20z"/>
    <path fill="var(--medal)" d="M26 33h3l-1 9h-4zm-6-8h24l-2 2H22z"/>`,
};
export function medallion(id) {
  return `<svg class="rival-piece" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
    <circle cx="32" cy="32" r="31" fill="var(--medal)" stroke="currentColor"/>
    <circle cx="32" cy="32" r="27.8" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="1.2 1.8"/>
    ${pieces[id]}<path d="M18 45h28l3 4H15zm-3 5h34v2H15z"/>
  </svg>`;
}

// Only one dated postmark appears on a page. Its date is the visible in-game year.
export function postmark(country, year, caption) {
  const city = country === 'us' ? 'NEW YORK' : 'TOKYO';
  return `<svg aria-hidden="true" class="postmark" width="152" height="92" viewBox="0 0 152 92" fill="currentColor">
    <defs><path id="city-arc" d="M78 46a28 28 0 0 1 56 0"/></defs>
    <g fill="none" stroke="currentColor">
      <circle cx="106" cy="46" r="42" stroke-width="2.5"/>
      <circle cx="106" cy="46" r="38"/>
      <path d="M70 34h72M70 58h72" stroke-width="1.4"/>
      ${[0,1,2,3].map(i => `<path d="M1 ${31 + i*10}q10 -6 20 0t20 0 20 0" stroke-width="2"/>`).join('')}
    </g>
    <g text-anchor="middle" font-weight="bold" font-size="12" letter-spacing="1.4">
      <text font-size="10" letter-spacing="1"><textPath href="#city-arc" startOffset="50%">${city}</textPath></text>
      <text x="106" y="53" font-size="18">${caption}</text>
      <text x="106" y="74" font-size="14">${year}</text>
    </g>
  </svg>`;
}

// Rasterize a self-contained print layer over the same local artwork as the ticket.
// All fields are fixed labels, dates or formatted numbers. No model or save payload.
export async function souvenirPNG(print, data) {
  const ink = '#153b34', brass = '#99753b', red = '#af4024';
  const en = data.country === 'us' ? 'UNITED STATES' : 'JAPAN';
  const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 540 675"
    fill="${ink}" font-family="Georgia, 'Songti SC', 'Noto Serif CJK SC', SimSun, serif" font-weight="700">
    <g fill="none" stroke="${ink}">
      <path stroke-width="2" d="M14 14H526V661H14Z"/>
      <path stroke-width=".75" d="M19 19H521V656H19Z M35 65H505 M35 69H505 M35 533H505"/>
      <path stroke-dasharray="4 3" stroke="${brass}" d="M25 427H515 M191 550V598 M347 550V598"/>
    </g>
    <text x="35" y="51" font-size="18">人生 CFO</text>
    <text x="505" y="50" text-anchor="end" font-size="13" letter-spacing="2.4">PORTFOLIO ATLAS</text>
    <text x="270" y="125" font-weight="900" font-size="46" text-anchor="middle" letter-spacing="3">投资年代记</text>
    <g color="${brass}">
      <g transform="translate(36,95) scale(.8)">${ornament}</g>
      <g transform="translate(504,95) scale(-.8,.8)">${ornament}</g>
    </g>
    <text x="57" y="212" font-weight="900" font-size="47" letter-spacing="3">${data.name}</text>
    <text x="59" y="237" font-size="12" letter-spacing="1.8" fill="${data.country==='us'?ink:red}">${en}</text>
    <text x="35" y="409" font-size="17">${data.edition} · 旅程纪念票</text>
    <text x="505" y="408" text-anchor="end" font-size="16" letter-spacing="1">${data.start}.01 — ${data.end.slice(0,7).replace('-', '.')}</text>
    <text x="35" y="461" font-size="16" fill="${brass}">最终净资产 · ${data.currency}</text>
    <text x="34" y="511" font-size="${data.wealth.length>12?32:41}" font-family="'Times New Roman',serif">${data.wealth}</text>
    <g transform="translate(358,449) rotate(-10 76 46) scale(.87)" color="${red}">${postmark(data.country, data.year, data.stamp)}</g>
    <g text-anchor="middle" font-size="15">
      <text x="113" y="562">累计组合回报</text>
      <text x="269" y="562">完整年度名义年化</text>
      <text x="425" y="562">结算期数</text>
      <g font-size="24" font-family="'Times New Roman',serif">
        <text x="113" y="593">${data.total}</text>
        <text x="269" y="593">${data.annual}</text>
        <text x="425" y="593">${data.count}</text>
      </g>
    </g>
    <rect x="35" y="612" width="470" height="32" fill="${ink}"/>
    <text x="270" y="633" text-anchor="middle" font-size="12" fill="#fff3d7" letter-spacing="1.2">模拟旅程 · 组合回报为扣费前名义回报，剔除家庭收支</text>
  </svg>`;
  const layer = new Image();
  layer.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(overlay);
  await Promise.all([layer.decode(), print.decode()]);
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#faf3e1';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(print, 70, 304, 940, 448);
  ctx.drawImage(layer, 0, 0);
  return canvas.toDataURL('image/png');
}
