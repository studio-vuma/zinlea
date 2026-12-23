// Posts 2 and 3 in the Swatches style, plus a preview of the top row of the profile.
// Post 2 · What we believe: "Who writes the brief?" on laterite (single image).
// Post 3 · Who we are: introduction on ink (3-slide carousel).
const path = require('path');
const { OUT, wm, page } = require('./base');
const { grain } = require('./style');
const { render } = require('./render');

const W = 1080, H = 1350, N = '#141b2d', WHITE = '#fbfaf7', LATERITE = '#a4553a';
const IG = path.join(OUT, 'instagram');
const css = `.c{width:${W}px;height:${H}px}.lab{font:500 18px 'Albert Sans';letter-spacing:.18em;text-transform:uppercase}`;
const P = (b) => page(W, H, b, css);
const softWhite = 'rgba(255,255,255,.88)';

const chip = (name, left, right, n) => `<div style="position:absolute;left:0;right:0;bottom:0;height:250px;background:${WHITE};padding:52px 90px 0">
 <div style="display:flex;justify-content:space-between;align-items:baseline"><div class="serif" style="font-size:58px;line-height:1;color:${N}">${name}</div><div class="lab" style="color:#9aa0ab">${n}</div></div>
 <div style="display:flex;justify-content:space-between;margin-top:22px"><div class="lab" style="color:#5b6170">${left}</div><div class="lab" style="color:#5b6170">${right}</div></div></div>`;
const top = (label) => `<div style="position:absolute;left:90px;top:90px;right:90px;display:flex;justify-content:space-between;align-items:center">${wm(260, softWhite)}<span class="lab" style="color:#fff;opacity:.75">${label}</span></div>`;

// ---- Post 2 ----
const post2 = P(`<div class="c" style="background:${LATERITE}">${grain(.22)}
 ${top('What we believe')}
 <div class="serif" style="position:absolute;left:90px;right:90px;top:330px;font-size:150px;line-height:1;letter-spacing:-.02em;color:${WHITE}">Who writes<br>the brief?</div>
 <div class="serif it" style="position:absolute;left:90px;width:760px;top:700px;font-size:46px;line-height:1.3;color:rgba(255,255,255,.85)">Africa has always had the assets. The question is who writes the brief.</div>
 ${chip('Laterite', 'The red earth of West Africa', 'Our conviction', 'Nº 02')}</div>`);

// ---- Post 3 ----
const p3cover = P(`<div class="c" style="background:${N}">${grain(.2)}
 ${top('An introduction')}
 <div class="serif" style="position:absolute;left:90px;right:110px;top:330px;font-size:104px;line-height:1.04;color:${WHITE}">Positioning Africa’s exceptional assets for global recognition.</div>
 <div style="position:absolute;left:90px;width:720px;top:820px;font:300 28px/1.55 'Albert Sans';color:rgba(255,255,255,.78)">Zambezi Strategy Group is a pan-African luxury brand strategy and market-entry consultancy.</div>
 ${chip('Ink', 'Zambezi Strategy Group', 'Swipe', '01 / 03')}</div>`);
const caps = ['Brand positioning', 'Market access', 'Strategic advisory', 'Research'];
const p3what = P(`<div class="c" style="background:#5d6670">${grain(.22)}
 ${top('What we do')}
 <div style="position:absolute;left:90px;right:90px;top:300px">
 ${caps.map((c, i) => `<div style="display:grid;grid-template-columns:90px 1fr;align-items:baseline;border-top:1px solid rgba(255,255,255,${i ? .3 : .8});padding:30px 0"><span class="lab" style="color:rgba(255,255,255,.7)">0${i + 1}</span><span class="serif" style="font-size:80px;line-height:1;color:${WHITE}">${c}</span></div>`).join('')}
 </div>
 ${chip('Kimberlite', 'Four capabilities', 'One standard', '02 / 03')}</div>`);
const p3where = P(`<div class="c" style="background:#2f5d50">${grain(.22)}
 ${top('Where we work')}
 <div class="serif" style="position:absolute;left:70px;top:230px;font-size:560px;line-height:1;font-weight:200;letter-spacing:-.04em;color:${WHITE}">9</div>
 <div style="position:absolute;left:90px;right:90px;top:820px;color:${WHITE}">
  <div class="serif" style="font-size:64px;line-height:1.08">sectors, from critical materials to agro-processing.</div>
 </div>
 ${chip('Malachite', 'zambezistrategy.com', 'Link in bio', '03 / 03')}</div>`);

// ---- Top-row preview (as the profile grid shows it, 3:4 crop of 4:5 posts) ----
const F = (p) => 'file://' + path.join(IG, p);
const preview = page(1200, 1000, `
<div style="width:1200px;height:840px;background:#fff;padding:60px;font-family:'Albert Sans';color:${N}">
 <div style="display:flex;align-items:center;gap:40px">
  <img src="${F('first-post/profile-picture.png')}" style="width:150px;height:150px;border-radius:50%">
  <div><div style="font-size:26px;font-weight:600">zsgafrica</div>
   <div style="font-size:18px;font-weight:600;margin-top:14px">Zambezi Strategy Group</div>
   <div style="font-size:17px;line-height:1.45;color:#333;margin-top:4px">Pan-African luxury brand strategy &amp; market entry.<br>Positioning Africa’s exceptional assets for global recognition.<br>Continental Currents, every Friday.</div></div>
 </div>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:50px">
  ${['post-3/03-1.png', 'post-2/02.png', 'first-post/01-1.png'].map(f => `<div style="aspect-ratio:3/4;overflow:hidden"><img src="${F(f)}" style="width:100%;height:100%;object-fit:cover;display:block"></div>`).join('')}
 </div>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);margin-top:20px;font-size:15px;color:#5b6170;letter-spacing:.12em;text-transform:uppercase">
  <div>Post 3 · Who we are</div><div>Post 2 · What we believe</div><div>Post 1 · How we work</div></div>
</div>`);

render([
  { file: path.join(IG, 'post-2', '02.png'), w: W, h: H, html: post2 },
  { file: path.join(IG, 'post-3', '03-1.png'), w: W, h: H, html: p3cover },
  { file: path.join(IG, 'post-3', '03-2.png'), w: W, h: H, html: p3what },
  { file: path.join(IG, 'post-3', '03-3.png'), w: W, h: H, html: p3where },
]).then(() => render([{ file: path.join(IG, 'top-row-preview.png'), w: 1200, h: 840, html: preview }]))
  .catch(e => { console.error(e); process.exit(1); });
