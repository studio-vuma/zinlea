// Three new visual directions for the ZSG social feed, with no website photography.
// A · The Atlas: specimen cards, coordinates, line drawings. A cabinet of Africa's assets.
// B · Currents: generative gold line fields, movement, the river as an idea.
// C · Monograph: fashion-magazine typography, gold foil, oversized numerals.
const path = require('path');
const { OUT, C, wm, page } = require('./base');
const { render } = require('./render');

const W = 1080, H = 1350;
const D = path.join(OUT, 'directions');

// seeded random so renders are repeatable
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

const grain = (op = 0.10, id = 'g') => `<svg style="position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:multiply;opacity:${op};pointer-events:none"><filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .25  0 0 0 0 .2  0 0 0 1.6 -.35"/></filter><rect width="100%" height="100%" filter="url(#${id})"/></svg>`;
const grainLight = (op = 0.07, id = 'gl') => `<svg style="position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:screen;opacity:${op};pointer-events:none"><filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .9  0 0 0 0 .75  0 0 0 1.4 -.3"/></filter><rect width="100%" height="100%" filter="url(#${id})"/></svg>`;

const foil = `linear-gradient(118deg,#7d5f33 0%,#c9a86f 18%,#efdcb0 30%,#b08d57 44%,#8a6a3c 58%,#d8bd88 72%,#f3e4c0 82%,#a07c48 100%)`;

const dCss = `
.c{width:${W}px;height:${H}px}
.k{font-size:20px}
.mono{font:500 19px 'Albert Sans';letter-spacing:.24em;text-transform:uppercase}
`;
const P = (b) => page(W, H, b, dCss);

// ---------- shapes ----------
// rough-cut crystal (octahedral) in gold hairline
const crystal = (cx, cy, s, stroke = C.gold) => {
  const p = (x, y) => `${cx + x * s},${cy + y * s}`;
  const T = p(0, -1), B = p(0, 1.05), L = p(-.86, -.05), R = p(.9, .02), F = p(-.12, .2), K = p(.28, -.22);
  const lines = [[T, L], [T, R], [T, F], [T, K], [B, L], [B, R], [B, F], [L, F], [F, R], [L, K], [K, R]];
  return `<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0">
   <polygon points="${T} ${L} ${F}" fill="${stroke}" opacity=".10"/><polygon points="${T} ${F} ${R}" fill="${stroke}" opacity=".18"/>
   <polygon points="${L} ${F} ${B}" fill="${stroke}" opacity=".06"/><polygon points="${F} ${R} ${B}" fill="${stroke}" opacity=".13"/>
   ${lines.map(([a, b]) => `<line x1="${a.split(',')[0]}" y1="${a.split(',')[1]}" x2="${b.split(',')[0]}" y2="${b.split(',')[1]}" stroke="${stroke}" stroke-width="1.6"/>`).join('')}
  </svg>`;
};

// flowing line field
const flow = ({ n = 70, y0 = 200, gap = 9, amp = 120, color = C.gold, op = .55, w = 1.2, x0 = -60, x1 = W + 60, s = 1 }) => {
  seed = 11 * s;
  const ph = [rnd() * 6, rnd() * 6, rnd() * 6];
  let out = '';
  for (let i = 0; i < n; i++) {
    const t = i / n;
    let d = '';
    for (let x = x0; x <= x1; x += 12) {
      const y = y0 + i * gap * (0.55 + 0.9 * Math.sin(x / 520 + ph[2]) ** 2)
        + amp * Math.sin(x / 260 + ph[0] + t * 1.4)
        + amp * .45 * Math.sin(x / 113 + ph[1] - t * 2.2) * (0.3 + t);
      d += (x === x0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    out += `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" opacity="${(op * (0.35 + 0.65 * Math.sin(Math.PI * t))).toFixed(3)}"/>`;
  }
  return `<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0">${out}</svg>`;
};

// a single river strand of many lines, diagonal, with five stage markers
const river = () => {
  let out = '';
  const pts = (x) => 1140 - x * 0.5 + 90 * Math.sin(x / 190) + 40 * Math.sin(x / 71);
  for (let i = 0; i < 34; i++) {
    const off = (i - 17) * (3.2 + 2.4 * Math.abs(Math.sin(i)));
    let d = '';
    for (let x = -40; x <= W + 40; x += 10) {
      const spread = 0.6 + 0.8 * Math.sin(x / 300 + 1.2) ** 2;
      d += (x === -40 ? 'M' : 'L') + x + ' ' + (pts(x) + off * spread).toFixed(1);
    }
    out += `<path d="${d}" fill="none" stroke="${C.navy}" stroke-width="1" opacity="${(0.15 + 0.55 * (1 - Math.abs(i - 17) / 17)).toFixed(2)}"/>`;
  }
  const stages = ['Identify', 'Position', 'Validate', 'Connect', 'Realise Value'];
  stages.forEach((s, i) => {
    const x = 150 + i * 190, y = pts(x);
    out += `<circle cx="${x}" cy="${y}" r="9" fill="${i === 4 ? C.gold : C.cream}" stroke="${C.gold}" stroke-width="2"/>
      <text x="${x}" y="${y - (i % 2 ? -52 : 34)}" text-anchor="middle" font-family="Newsreader" font-weight="300" font-size="34" fill="${C.navy}">${s}</text>`;
  });
  return `<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0">${out}</svg>`;
};

// ---------- A · The Atlas ----------
const frame = (color) => `<div style="position:absolute;inset:56px;border:1px solid ${color}"></div>`;
const A1 = P(`<div class="c" style="background:#efe9de">${grain(.16, 'a1')}${frame('#c9bfae')}
 <div style="position:absolute;left:100px;right:100px;top:100px;display:flex;justify-content:space-between" class="mono"><span style="color:${C.navy}">ZSG Atlas · Nº 01</span><span style="color:${C.muted}">Diamonds &amp; Precious Resources</span></div>
 ${crystal(540, 560, 250)}
 <div style="position:absolute;left:100px;right:100px;top:930px;text-align:center">
  <div class="serif it" style="font-size:96px;line-height:1">Rough diamond</div>
  <div class="mono" style="color:${C.gold};margin-top:30px">Orapa, Botswana · 21°18′ S, 25°22′ E</div>
 </div>
 <div style="position:absolute;left:100px;right:100px;bottom:100px;display:flex;justify-content:space-between;align-items:center">${wm(260, C.navy)}<span class="mono" style="color:${C.muted}">Exhibit 01 / 09</span></div>
</div>`);

const A2 = P(`<div class="c navy">${grainLight(.10, 'a2')}${frame('#2c3550')}
 <div style="position:absolute;left:100px;right:100px;top:100px;display:flex;justify-content:space-between" class="mono"><span style="color:${C.gold}">Continental Currents</span><span style="color:#8a90a0">17 · 12 · 2026</span></div>
 <div class="serif" style="position:absolute;left:92px;top:170px;font-size:320px;font-weight:200;line-height:1;color:${C.gold}">Nº 11</div>
 <div style="position:absolute;left:100px;right:100px;top:640px">
  ${[['Port Louis', '20°10′ S, 57°30′ E', 'AfDB and the US DFC sign a non-binding co-investment framework.'], ['Nairobi', '1°17′ S, 36°49′ E', 'Local-music consumption up 49% in Spotify’s 2026 Wrapped data.']].map(([c, ll, t]) => `
  <div style="border-top:1px solid #2c3550;padding:34px 0;display:grid;grid-template-columns:330px 1fr;gap:30px">
   <div><div class="serif" style="font-size:52px;line-height:1">${c}</div><div class="mono" style="font-size:15px;color:#8a90a0;margin-top:14px">${ll}</div></div>
   <div style="font:300 30px/1.5 'Albert Sans';color:#c9ccd5">${t}</div></div>`).join('')}
 </div>
 <div style="position:absolute;left:100px;right:100px;bottom:100px;display:flex;justify-content:space-between;align-items:center">${wm(260, '#aab0bd')}<span class="mono" style="color:${C.gold}">Every Friday</span></div>
</div>`);

const A3 = P(`<div class="c" style="background:#efe9de">${grain(.16, 'a3')}${frame('#c9bfae')}
 <div style="position:absolute;left:200px;top:56px;bottom:56px;width:1px;background:#d7b9a0"></div>
 <div class="mono" style="position:absolute;left:100px;top:100px;color:${C.muted}">Index</div>
 <div style="position:absolute;left:250px;right:110px;top:300px">
  <div class="mono" style="color:${C.gold}">On recognition</div>
  <p class="serif" style="font-size:88px;line-height:1.08;margin-top:40px">Recognition is created deliberately.</p>
  <p class="serif it" style="font-size:88px;line-height:1.08;color:${C.muted}">It is never left to chance.</p>
 </div>
 <div class="mono" style="position:absolute;left:250px;bottom:100px;color:${C.navy}">The ZSG Positioning Model</div>
</div>`);

// ---------- B · Currents ----------
const B1 = P(`<div class="c navy">${flow({ y0: 120, n: 80, gap: 8, amp: 110, s: 1 })}${grainLight(.08, 'b1')}
 <div style="position:absolute;left:0;right:0;bottom:0;height:560px;background:linear-gradient(to top,${C.navy} 55%,rgba(20,27,45,0))"></div>
 <div style="position:absolute;left:100px;right:100px;bottom:180px">
  <p class="serif it" style="font-size:94px;line-height:1.08">Africa has always had the assets.</p>
  <p class="serif" style="font-size:94px;line-height:1.08;color:${C.gold}">The question is who writes the brief.</p>
 </div>
 <div style="position:absolute;left:100px;right:100px;bottom:90px;display:flex;justify-content:space-between;align-items:center">${wm(260, '#aab0bd')}<span class="mono" style="color:#8a90a0">Zinzile Vuma</span></div>
</div>`);

const B2 = P(`<div class="c" style="background:${C.navy2}">${flow({ y0: -60, n: 60, gap: 7, amp: 70, s: 3, op: .6 })}${grainLight(.08, 'b2')}
 <div style="position:absolute;left:0;right:0;top:520px;bottom:0;background:${C.navy2}"></div>
 <div style="position:absolute;left:100px;right:100px;top:580px">
  <div class="mono" style="color:${C.gold}">Continental Currents · Issue 11</div>
  <h1 class="serif" style="font-size:112px;line-height:1;margin-top:34px;color:#fff">A new door<br>in Mauritius.</h1>
  <p class="serif it" style="font-size:56px;color:#c9ccd5;margin-top:30px">And Kenya’s music finds its export market.</p>
 </div>
 <div style="position:absolute;left:100px;right:100px;bottom:90px;display:flex;justify-content:space-between;align-items:center">${wm(260, '#aab0bd')}<span class="mono" style="color:${C.gold}">Every Friday</span></div>
</div>`);

const B3 = P(`<div class="c cream">${river()}${grain(.10, 'b3')}
 <div style="position:absolute;left:100px;top:100px">
  <div class="mono" style="color:${C.gold}">The ZSG Positioning Model</div>
  <p class="serif" style="font-size:84px;line-height:1.05;margin-top:30px">From exceptional assets<br><span class="it" style="color:${C.muted}">to enduring recognition.</span></p>
 </div>
 <div style="position:absolute;left:100px;right:100px;bottom:90px;display:flex;justify-content:space-between;align-items:center">${wm(260, C.navy)}<span class="mono" style="color:${C.muted}">Five stages</span></div>
</div>`);

// ---------- C · Monograph ----------
const C1 = P(`<div class="c" style="background:${C.cream}">
 <div style="position:absolute;left:0;right:0;top:0;height:820px;background:${foil}">${grain(.35, 'c1')}
  <div class="serif" style="position:absolute;right:-40px;bottom:-150px;font-size:820px;font-weight:200;line-height:1;color:rgba(255,248,230,.38);letter-spacing:-.04em">01</div>
 </div>
 <div style="position:absolute;left:100px;right:100px;top:880px">
  <div class="mono" style="color:${C.muted}">Sector 01 of 09</div>
  <h1 class="serif" style="font-size:104px;line-height:1;margin-top:24px">Diamonds &amp;<br><span class="it">Precious Resources</span></h1>
 </div>
 <div style="position:absolute;right:100px;bottom:90px">${wm(240, C.navy)}</div>
</div>`);

const C2 = P(`<div class="c" style="background:${C.cream}">${grain(.10, 'c2')}
 <div class="serif it" style="position:absolute;left:70px;top:40px;font-size:470px;line-height:.9;letter-spacing:-.03em">Who</div>
 <div class="serif" style="position:absolute;right:100px;top:520px;font-size:150px;line-height:1;text-align:right">writes</div>
 <div class="serif" style="position:absolute;left:100px;top:700px;font-size:150px;line-height:1;color:${C.gold}">the brief?</div>
 <div style="position:absolute;left:100px;width:480px;top:960px;font:300 28px/1.55 'Albert Sans';color:#4a5060">Africa has always had the assets. The question was never quality. It is who decides how the world reads them.</div>
 <div style="position:absolute;left:100px;right:100px;bottom:90px;display:flex;justify-content:space-between;align-items:center">${wm(240, C.navy)}<span class="mono" style="color:${C.muted}">Essay · Perspectives</span></div>
</div>`);

const C3 = P(`<div class="c navy">${grainLight(.08, 'c3')}
 <div class="mono" style="position:absolute;left:110px;top:100px;transform-origin:left top;transform:rotate(90deg) translateY(-100%);color:${C.gold};white-space:nowrap;font-size:22px">Continental Currents · Every Friday</div>
 <div class="serif" style="position:absolute;right:-30px;top:20px;font-size:760px;font-weight:200;line-height:1;color:transparent;-webkit-text-stroke:2px ${C.gold};letter-spacing:-.05em">11</div>
 <div style="position:absolute;left:180px;right:100px;top:820px">
  <h1 class="serif" style="font-size:96px;line-height:1.02">A new door in Mauritius.</h1>
  <p class="serif it" style="font-size:48px;color:#c9ccd5;margin-top:24px">Kenya’s music finds its export market.</p>
 </div>
 <div style="position:absolute;left:180px;right:100px;bottom:90px;display:flex;justify-content:space-between;align-items:center">${wm(240, '#aab0bd')}<span class="mono" style="color:#8a90a0">17 · 12 · 26</span></div>
</div>`);

const tiles = { 'A1': A1, 'A2': A2, 'A3': A3, 'B1': B1, 'B2': B2, 'B3': B3, 'C1': C1, 'C2': C2, 'C3': C3 };
const F = (p) => 'file://' + path.join(OUT, p);

const names = [
  ['A', 'The Atlas', 'A cabinet of Africa’s assets. Each post is a specimen card: a line drawing, a place, its coordinates. Archival, collectable, quietly scientific.'],
  ['B', 'Currents', 'Movement instead of photographs. Generative gold line fields that echo the river and the weekly series, ready to animate for Reels and YouTube.'],
  ['C', 'Monograph', 'A fashion-house monograph. Oversized numerals, gold foil, type set like a magazine cover. The most luxurious and the most confident.'],
];
const board = page(1800, 2060, `
<div style="width:1800px;height:2060px;background:#e9e6e0;padding:80px 90px">
 <div class="k" style="font-size:15px">ZSG social · New directions</div>
 <h1 class="serif" style="font-size:72px;margin-top:14px">Three ways to look nothing like a template.</h1>
 <p style="font:300 20px/1.6 'Albert Sans';color:#4a5060;max-width:1100px;margin-top:14px">No website photographs. Same navy, cream and gold, same two typefaces, used with far more nerve. Pick one, or mix: for example the Atlas for assets, Currents for Fridays, the Monograph for essays.</p>
 ${names.map(([L, n, d]) => `
 <div style="display:grid;grid-template-columns:360px 1fr;gap:50px;margin-top:64px;align-items:start">
  <div style="padding-top:10px"><div class="serif" style="font-size:120px;font-weight:200;color:${C.gold};line-height:.9">${L}</div><div class="serif" style="font-size:52px;margin-top:14px">${n}</div><p style="font:300 18px/1.6 'Albert Sans';color:#4a5060;margin-top:14px">${d}</p></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${[1, 2, 3].map(i => `<img src="${F(`directions/${L}${i}.png`)}" style="width:100%;display:block;box-shadow:0 18px 40px -24px #0006">`).join('')}</div>
 </div>`).join('')}
</div>`);

const jobs = [
  ...Object.entries(tiles).map(([n, html]) => ({ file: path.join(D, `${n}.png`), w: W, h: H, html })),
  { file: path.join(D, 'directions-board.png'), w: 1800, h: 2060, html: board },
];
if (require.main === module) {
  const only = process.argv[2];
  render(only ? jobs.filter(j => j.file.includes(only)) : jobs).catch(e => { console.error(e); process.exit(1); });
}
