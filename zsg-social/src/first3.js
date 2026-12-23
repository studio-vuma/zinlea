// "Your first three posts" in each gold-free direction (D Gallery, E Swatches, F Plaster).
const path = require('path');
const { OUT, wm, page } = require('./base');
const { grain } = require('./style');
const { render } = require('./render');

const W = 1080, H = 1350, N = '#141b2d';
const D = path.join(OUT, 'directions', 'first-three');
const css = `.c{width:${W}px;height:${H}px}.lab{font:500 18px 'Albert Sans';letter-spacing:.18em;text-transform:uppercase}`;
const P = (b) => page(W, H, b, css);
const stages = ['Identify', 'Position', 'Validate', 'Connect', 'Realise Value'];
const foot = (ink, right, rc) => `<div style="position:absolute;left:90px;right:90px;bottom:84px;display:flex;justify-content:space-between;align-items:center">${wm(230, ink)}<span class="lab" style="color:${rc}">${right}</span></div>`;

// ---- D · Gallery ----
const white = '#fbfaf7';
const D_intro = P(`<div class="c" style="background:${white}">
 <div class="lab" style="position:absolute;left:90px;top:90px;color:${N}">Zambezi Strategy Group</div>
 <div class="serif" style="position:absolute;left:90px;right:150px;top:760px;font-size:78px;line-height:1.06;color:${N}">Positioning Africa’s exceptional assets for global recognition.</div>
 ${foot(N, 'Nº 03', '#9aa0ab')}</div>`);
const D_belief = P(`<div class="c" style="background:${white}">
 <div class="serif" style="position:absolute;left:84px;top:430px;font-size:150px;line-height:1;letter-spacing:-.03em;color:${N}">Who writes<br>the brief?</div>
 <div style="position:absolute;left:560px;right:90px;top:790px;font:300 26px/1.55 'Albert Sans';color:#3c4252">Africa has always had the assets. The question is who writes the brief.</div>
 ${foot(N, 'Nº 02', '#9aa0ab')}</div>`);
const D_method = P(`<div class="c" style="background:${white}">
 <div class="lab" style="position:absolute;left:90px;top:90px;color:${N}">The Positioning Model</div>
 <div style="position:absolute;left:90px;right:90px;top:330px">
 ${stages.map((s, i) => `<div style="display:grid;grid-template-columns:90px 1fr;align-items:baseline;border-top:1px solid ${i ? '#e3e1dc' : N};padding:24px 0"><span class="lab" style="color:#9aa0ab">0${i + 1}</span><span class="serif" style="font-size:76px;line-height:1;color:${N}">${s}</span></div>`).join('')}
 </div>
 ${foot(N, 'Nº 01', '#9aa0ab')}</div>`);

// ---- E · Swatches ----
const chip = (name, l, r, n) => `<div style="position:absolute;left:0;right:0;bottom:0;height:250px;background:${white};padding:52px 90px 0">
 <div style="display:flex;justify-content:space-between;align-items:baseline"><div class="serif" style="font-size:58px;line-height:1;color:${N}">${name}</div><div class="lab" style="color:#9aa0ab">${n}</div></div>
 <div style="display:flex;justify-content:space-between;margin-top:22px"><div class="lab" style="color:#5b6170">${l}</div><div class="lab" style="color:#5b6170">${r}</div></div></div>`;
const E_intro = P(`<div class="c" style="background:${N}">${grain(.2)}
 <div style="position:absolute;left:90px;top:90px">${wm(300, 'rgba(255,255,255,.9)')}</div>
 <div class="serif" style="position:absolute;left:90px;right:120px;top:560px;font-size:76px;line-height:1.08;color:${white}">Positioning Africa’s exceptional assets for global recognition.</div>
 ${chip('Ink', 'Zambezi Strategy Group', 'An introduction', 'Nº 03')}</div>`);
const E_belief = P(`<div class="c" style="background:#a4553a">${grain(.22)}
 <div class="serif" style="position:absolute;left:90px;right:90px;top:330px;font-size:118px;line-height:1.02;color:${white}">Who writes<br>the brief?</div>
 <div style="position:absolute;left:90px;width:560px;top:650px;font:300 28px/1.55 'Albert Sans';color:rgba(255,255,255,.88)">Africa has always had the assets. The question is who writes the brief.</div>
 ${chip('Laterite', 'Red earth of the Sahel', 'Our conviction', 'Nº 02')}</div>`);
const bands = [['#2f5d50', 'Malachite'], ['#5d6670', 'Kimberlite'], ['#a4553a', 'Laterite'], ['#c9b08f', 'Sandstone'], [N, 'Ink']];
const E_method = P(`<div class="c" style="background:${white}">
 ${bands.map(([c, m], i) => `<div style="position:absolute;top:0;bottom:250px;left:${i * 216}px;width:216px;background:${c}">
  <div style="position:absolute;left:22px;right:10px;bottom:34px;color:${i === 3 ? N : white}"><div class="lab" style="font-size:14px;opacity:.85">0${i + 1}</div><div class="serif" style="font-size:${i === 4 ? 30 : 34}px;line-height:1.05;margin-top:8px">${stages[i]}</div></div></div>`).join('')}
 ${grain(.18)}
 ${chip('Five stages', 'The ZSG Positioning Model', 'From asset to recognition', 'Nº 01')}</div>`);

// ---- F · Plaster ----
const plaster = (inner) => `<div class="c" style="background:linear-gradient(160deg,#efeae2 0%,#e8e2d8 55%,#ddd5c8 100%)">${inner}${grain(.18)}</div>`;
const F_intro = P(plaster(`
 <div style="position:absolute;left:300px;top:150px;width:480px;height:700px;border-radius:240px 240px 0 0;background:linear-gradient(180deg,#d6cdbf,#e3dbcf);box-shadow:inset 30px 40px 70px rgba(90,75,55,.28),inset -10px -6px 30px rgba(255,255,255,.5)"></div>
 <div style="position:absolute;left:300px;top:850px;width:480px;height:18px;background:linear-gradient(#cfc6b8,#e6dfd4)"></div>
 <div class="serif" style="position:absolute;left:120px;right:120px;top:930px;text-align:center;font-size:48px;line-height:1.15;color:${N}">Positioning Africa’s exceptional assets for global recognition.</div>
 ${foot(N, 'Nº 03', '#8a8578')}`));
const F_belief = P(plaster(`
 <div style="position:absolute;left:250px;top:900px;width:580px;height:70px;border-radius:50%;background:radial-gradient(ellipse,rgba(80,65,45,.35),rgba(80,65,45,0) 70%);filter:blur(8px)"></div>
 <div style="position:absolute;left:330px;top:560px;width:420px;height:370px;background:linear-gradient(90deg,#cfc6b8 0%,#ece6dc 38%,#e2dbcf 60%,#c6bcac 100%)"></div>
 <div style="position:absolute;left:330px;top:890px;width:420px;height:80px;border-radius:50%;background:linear-gradient(90deg,#cfc6b8 0%,#ece6dc 38%,#e2dbcf 60%,#c6bcac 100%)"></div>
 <div style="position:absolute;left:330px;top:520px;width:420px;height:80px;border-radius:50%;background:radial-gradient(ellipse at 45% 40%,#f3efe8,#ddd5c8)"></div>
 <div style="position:absolute;left:430px;top:330px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle at 36% 32%,#f7f3ec 0%,#ddd4c6 45%,#b5aa98 100%);box-shadow:0 30px 40px -20px rgba(80,65,45,.35)"></div>
 <div class="serif" style="position:absolute;left:110px;right:110px;top:1030px;text-align:center;font-size:46px;line-height:1.15;color:${N}">Africa has always had the assets. The question is who writes the brief.</div>
 ${foot(N, 'Nº 02', '#8a8578')}`));
const F_method = P(plaster(`
 <div style="position:absolute;left:90px;top:100px"><div class="lab" style="color:#8a8578">The ZSG Positioning Model</div><div class="serif" style="font-size:66px;line-height:1.05;color:${N};margin-top:22px">Five stages.</div></div>
 ${stages.map((s, i) => `<div style="position:absolute;left:${90 + i * 180}px;bottom:180px;width:180px;height:${150 + i * 120}px;background:linear-gradient(180deg,${['#e6dfd4', '#e2dbcf', '#ddd5c8', '#d8cfc1', '#d2c8b9'][i]},#cfc6b8);box-shadow:inset -14px 0 24px rgba(90,75,55,.14),0 -1px 0 rgba(255,255,255,.7)">
   <div style="position:absolute;left:18px;top:18px;font:500 15px 'Albert Sans';letter-spacing:.14em;color:#8a8578">0${i + 1}</div>
   <div class="serif" style="position:absolute;left:18px;top:44px;right:8px;font-size:${i === 4 ? 26 : 30}px;line-height:1.05;color:${N}">${s}</div></div>`).join('')}
 ${foot(N, 'Nº 01', '#8a8578')}`));

const sets = { D: [D_intro, D_belief, D_method], E: [E_intro, E_belief, E_method], F: [F_intro, F_belief, F_method] };
const label = { D: 'Gallery', E: 'Swatches', F: 'Plaster' };
const F = (p) => 'file://' + path.join(OUT, p);
const jobs = [];
for (const [k, arr] of Object.entries(sets)) arr.forEach((html, i) => jobs.push({ file: path.join(D, `${k}-post-${3 - i}.png`), w: W, h: H, html }));

const board = page(1800, 2200, `
<div style="width:1800px;height:2200px;background:#f1efea;padding:80px 90px">
 <div class="lab" style="color:#5b6170;font-size:15px">ZSG Instagram · Your first three posts</div>
 <h1 class="serif" style="font-size:72px;margin-top:14px;color:${N}">Who we are. What we believe. How we work.</h1>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:30px;margin-top:26px;font:300 18px/1.55 'Albert Sans';color:#4a5060;max-width:1400px">
  <div><b style="color:${N};font-weight:600">Post 3, top-left · Who we are.</b> Posted last, so it’s the first thing people see: the one-line positioning.</div>
  <div><b style="color:${N};font-weight:600">Post 2, middle · What we believe.</b> The conviction the firm is built on: who writes the brief.</div>
  <div><b style="color:${N};font-weight:600">Post 1, right · How we work.</b> Posted first: the Positioning Model, swiping through the five stages.</div>
 </div>
 ${['D', 'E', 'F'].map(k => `
 <div style="margin-top:56px">
  <div class="lab" style="color:${N};font-size:16px">${k} · ${label[k]}</div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:16px;width:1300px">${[3, 2, 1].map(n => `<img src="${F(`directions/first-three/${k}-post-${n}.png`)}" style="width:100%;display:block">`).join('')}</div>
 </div>`).join('')}
</div>`);
jobs.push({ file: path.join(D, 'first-three-board.png'), w: 1800, h: 2200, html: board });
render(jobs).catch(e => { console.error(e); process.exit(1); });
