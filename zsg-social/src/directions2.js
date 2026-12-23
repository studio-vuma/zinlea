// Round 2: three gold-free directions.
// D · Gallery: white walls, navy type, museum labels. Almost nothing on the page.
// E · Swatches: Africa's materials as flat colour fields, like a finish catalogue.
// F · Plaster: soft architectural forms in stone and light, one colour mood.
const path = require('path');
const { OUT, wm, page } = require('./base');
const { grain } = require('./style');
const { render } = require('./render');

const W = 1080, H = 1350;
const D = path.join(OUT, 'directions');
const N = '#141b2d';
const css = `.c{width:${W}px;height:${H}px}
.lab{font:500 18px 'Albert Sans';letter-spacing:.18em;text-transform:uppercase}
.sans{font-family:'Albert Sans'}`;
const P = (b) => page(W, H, b, css);

// ---------- D · Gallery ----------
const wallFoot = (right) => `<div style="position:absolute;left:90px;right:90px;bottom:84px;display:flex;justify-content:space-between;align-items:center">${wm(230, N)}<span class="lab" style="color:#9aa0ab">${right}</span></div>`;
const D1 = P(`<div class="c" style="background:#fbfaf7">
 <div class="serif" style="position:absolute;left:84px;top:470px;font-size:168px;line-height:1;letter-spacing:-.03em;color:${N}">Recognition.</div>
 <div style="position:absolute;left:560px;right:90px;top:700px;font:300 26px/1.55 'Albert Sans';color:#3c4252">Is created deliberately. It is never left to chance.</div>
 ${wallFoot('Nº 02')}
</div>`);
const D2 = P(`<div class="c" style="background:#fbfaf7">
 <div class="lab" style="position:absolute;left:90px;top:90px;color:${N}">Continental Currents</div>
 <div class="lab" style="position:absolute;right:90px;top:90px;color:#9aa0ab">17.12.2026</div>
 <div class="sans" style="position:absolute;left:72px;top:170px;font-size:520px;font-weight:200;line-height:1;letter-spacing:-.06em;color:${N}">11</div>
 <div style="position:absolute;left:90px;right:90px;top:820px;border-top:1px solid ${N};padding-top:34px;display:grid;grid-template-columns:1fr 1fr;gap:40px">
  <div class="serif" style="font-size:54px;line-height:1.08;color:${N}">A new door in Mauritius.</div>
  <div class="serif" style="font-size:54px;line-height:1.08;color:${N}">Kenya’s music finds its export market.</div>
 </div>
 ${wallFoot('Every Friday')}
</div>`);
const D3 = P(`<div class="c" style="background:#fbfaf7">
 <div style="position:absolute;left:330px;top:250px;width:420px;height:520px;background:${N}"></div>
 <div style="position:absolute;left:330px;top:820px;width:420px">
  <div class="serif" style="font-size:44px;line-height:1.1;color:${N}">Critical Materials</div>
  <div style="font:300 21px/1.55 'Albert Sans';color:#5b6170;margin-top:12px">Sector 01 of 09<br>Zambezi Strategy Group</div>
 </div>
 ${wallFoot('01 / 09')}
</div>`);

// ---------- E · Swatches ----------
const swatch = (bg, ink, name, place, sector, n) => P(`<div class="c" style="background:${bg}">${grain(.22)}
 <div style="position:absolute;left:0;right:0;bottom:0;height:250px;background:#fbfaf7;padding:52px 90px 0">
  <div style="display:flex;justify-content:space-between;align-items:baseline">
   <div class="serif" style="font-size:58px;line-height:1;color:${N}">${name}</div>
   <div class="lab" style="color:#9aa0ab">${n}</div>
  </div>
  <div style="display:flex;justify-content:space-between;margin-top:22px">
   <div class="lab" style="color:#5b6170">${place}</div>
   <div class="lab" style="color:#5b6170">${sector}</div>
  </div>
 </div>
 <div style="position:absolute;left:90px;top:90px">${wm(230, ink)}</div>
</div>`);
const E1 = swatch('#2f5d50', 'rgba(255,255,255,.85)', 'Malachite', 'Katanga, DR Congo', 'Critical Materials', 'Nº 01');
const E2 = swatch('#5d6670', 'rgba(255,255,255,.85)', 'Kimberlite', 'Kimberley, South Africa', 'Diamonds', 'Nº 02');
const E3 = P(`<div class="c" style="background:#a4553a">${grain(.22)}
 <div style="position:absolute;left:90px;top:90px">${wm(230, 'rgba(255,255,255,.85)')}</div>
 <div style="position:absolute;left:90px;right:90px;top:430px;color:#fbfaf7">
  <div class="lab" style="opacity:.8">Continental Currents · Nº 11</div>
  <div class="serif" style="font-size:104px;line-height:1.02;margin-top:30px">A new door<br>in Mauritius.</div>
 </div>
 <div style="position:absolute;left:0;right:0;bottom:0;height:250px;background:#fbfaf7;padding:52px 90px 0">
  <div style="display:flex;justify-content:space-between;align-items:baseline"><div class="serif" style="font-size:58px;line-height:1;color:${N}">Laterite</div><div class="lab" style="color:#9aa0ab">Every Friday</div></div>
  <div class="lab" style="color:#5b6170;margin-top:22px">The colour of this week’s issue</div>
 </div>
</div>`);

// ---------- F · Plaster ----------
const stone = '#e8e2d8';
const plaster = (inner) => `<div class="c" style="background:linear-gradient(160deg,#efeae2 0%,${stone} 55%,#ddd5c8 100%)">${inner}${grain(.18)}</div>`;
const fFoot = (right) => `<div style="position:absolute;left:90px;right:90px;bottom:84px;display:flex;justify-content:space-between;align-items:center">${wm(230, N)}<span class="lab" style="color:#8a8578">${right}</span></div>`;
const F1 = P(plaster(`
 <div style="position:absolute;left:300px;top:170px;width:480px;height:720px;border-radius:240px 240px 0 0;background:linear-gradient(180deg,#d6cdbf,#e3dbcf);box-shadow:inset 30px 40px 70px rgba(90,75,55,.28),inset -10px -6px 30px rgba(255,255,255,.5)"></div>
 <div style="position:absolute;left:300px;top:890px;width:480px;height:18px;background:linear-gradient(#cfc6b8,#e6dfd4)"></div>
 <div style="position:absolute;left:90px;right:90px;top:980px;text-align:center">
  <div class="serif" style="font-size:52px;line-height:1.15;color:${N}">Recognition is created deliberately.</div>
 </div>
 ${fFoot('Nº 02')}`));
const F2 = P(plaster(`
 <div style="position:absolute;left:250px;top:930px;width:580px;height:70px;border-radius:50%;background:radial-gradient(ellipse,rgba(80,65,45,.35),rgba(80,65,45,0) 70%);filter:blur(8px)"></div>
 <div style="position:absolute;left:330px;top:560px;width:420px;height:400px;background:linear-gradient(90deg,#cfc6b8 0%,#ece6dc 38%,#e2dbcf 60%,#c6bcac 100%)"></div>
 <div style="position:absolute;left:330px;top:520px;width:420px;height:80px;border-radius:50%;background:radial-gradient(ellipse at 45% 40%,#f3efe8,#ddd5c8)"></div>
 <div style="position:absolute;left:330px;top:920px;width:420px;height:80px;border-radius:50%;background:linear-gradient(90deg,#cfc6b8 0%,#ece6dc 38%,#e2dbcf 60%,#c6bcac 100%);z-index:0"></div>
 <div style="position:absolute;left:430px;top:330px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle at 36% 32%,#f7f3ec 0%,#ddd4c6 45%,#b5aa98 100%);box-shadow:0 30px 40px -20px rgba(80,65,45,.35)"></div>
 <div style="position:absolute;left:90px;right:90px;top:1060px;text-align:center"><div class="serif" style="font-size:48px;color:${N}">Critical Materials</div><div class="lab" style="color:#8a8578;margin-top:14px">Sector 01 of 09</div></div>
 ${fFoot('')}`));
const steps = ['Identify', 'Position', 'Validate', 'Connect', 'Realise Value'];
const F3 = P(plaster(`
 <div style="position:absolute;left:90px;top:100px"><div class="lab" style="color:#8a8578">The ZSG Positioning Model</div><div class="serif" style="font-size:66px;line-height:1.05;color:${N};margin-top:22px">Five stages.</div></div>
 ${steps.map((s, i) => `<div style="position:absolute;left:${90 + i * 180}px;bottom:${180}px;width:180px;height:${150 + i * 120}px;background:linear-gradient(180deg,${['#e6dfd4', '#e2dbcf', '#ddd5c8', '#d8cfc1', '#d2c8b9'][i]},#cfc6b8);box-shadow:inset -14px 0 24px rgba(90,75,55,.14),0 -1px 0 rgba(255,255,255,.7)">
   <div style="position:absolute;left:18px;top:18px;font:500 15px 'Albert Sans';letter-spacing:.14em;color:#8a8578">0${i + 1}</div>
   <div class="serif" style="position:absolute;left:18px;top:44px;right:8px;font-size:${i === 4 ? 26 : 30}px;line-height:1.05;color:${N}">${s}</div></div>`).join('')}
 ${fFoot('')}`));

const tiles = { D1, D2, D3, E1, E2, E3, F1, F2, F3 };
const F = (p) => 'file://' + path.join(OUT, p);
const names = [
  ['D', 'Gallery', 'White walls and navy type. Each post is placed like a work in a gallery, with a small label beside it. Very little on the page, and complete confidence.'],
  ['E', 'Swatches', 'Africa’s materials as flat colour, like a finish catalogue: malachite, kimberlite, laterite. Each post is named for a real material and the place it comes from.'],
  ['F', 'Plaster', 'Soft architectural forms in stone and light: an arch, a plinth, a stair. One colour mood and calm shadows, the closest to Rimadesio.'],
];
const board = page(1800, 2060, `
<div style="width:1800px;height:2060px;background:#f1efea;padding:80px 90px">
 <div class="lab" style="color:#5b6170;font-size:15px">ZSG social · Round two · No gold</div>
 <h1 class="serif" style="font-size:72px;margin-top:14px;color:${N}">Quieter, and more modern.</h1>
 <p style="font:300 20px/1.6 'Albert Sans';color:#4a5060;max-width:1100px;margin-top:14px">Three new directions with no gold and no website photographs. Navy stays as the ink. Everything else is white space, material colour or stone.</p>
 ${names.map(([L, n, d]) => `
 <div style="display:grid;grid-template-columns:360px 1fr;gap:50px;margin-top:64px;align-items:start">
  <div style="padding-top:10px"><div class="serif" style="font-size:120px;font-weight:200;color:${N};line-height:.9">${L}</div><div class="serif" style="font-size:52px;margin-top:14px;color:${N}">${n}</div><p style="font:300 18px/1.6 'Albert Sans';color:#4a5060;margin-top:14px">${d}</p></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${[1, 2, 3].map(i => `<img src="${F(`directions/${L}${i}.png`)}" style="width:100%;display:block;box-shadow:0 18px 40px -24px #0005">`).join('')}</div>
 </div>`).join('')}
</div>`);

const jobs = [
  ...Object.entries(tiles).map(([n, html]) => ({ file: path.join(D, `${n}.png`), w: W, h: H, html })),
  { file: path.join(D, 'directions-board-2.png'), w: 1800, h: 2060, html: board },
];
render(process.argv[2] ? jobs.filter(j => j.file.includes(process.argv[2])) : jobs).catch(e => { console.error(e); process.exit(1); });
