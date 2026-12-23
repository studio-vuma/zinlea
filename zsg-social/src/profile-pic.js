// Profile picture options that spell out the firm: ZSG, with the full name where it stays legible.
const path = require('path');
const { OUT, page } = require('./base');
const { grain } = require('./style');
const { render } = require('./render');

const N = '#141b2d', WHITE = '#fbfaf7';
const D = path.join(OUT, 'instagram', 'first-post');
// Instagram crops to a circle: keep everything inside the central ~80%.
const pic = (bg, ink, withName) => page(1080, 1080, `
<div class="c" style="width:1080px;height:1080px;background:${bg};display:flex;flex-direction:column;align-items:center;justify-content:center">${grain(.18)}
 <div class="serif" style="font-size:${withName ? 330 : 380}px;line-height:1;font-weight:300;letter-spacing:.02em;color:${ink};transform:translateY(${withName ? -10 : -20}px)">ZSG</div>
 ${withName ? `<div style="width:120px;height:2px;background:${ink};opacity:.5;margin-top:30px"></div>
 <div style="font:500 40px 'Albert Sans';letter-spacing:.2em;text-transform:uppercase;color:${ink};margin-top:34px;text-align:center;line-height:1.5">Zambezi<br>Strategy Group</div>` : ''}
</div>`);

const opts = [
  ['profile-picture.png', N, WHITE, true],          // recommended: ZSG + full name, ink
  ['profile-picture-zsg-only.png', N, WHITE, false], // ZSG only, ink
  ['profile-picture-laterite.png', '#a4553a', WHITE, true],
];
const F = (p) => 'file://' + path.join(D, p);
const preview = page(1500, 640, `
<div style="width:1500px;height:640px;background:#fff;padding:50px 60px;font-family:'Albert Sans';color:${N}">
 <div style="font:500 15px 'Albert Sans';letter-spacing:.18em;text-transform:uppercase;color:#5b6170">Profile picture at real size: profile (110px), feed (40px)</div>
 <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:40px;margin-top:40px">
 ${opts.map(([f], i) => `<div>
   <img src="${F(f)}" style="width:300px;height:300px;border-radius:50%;display:block;box-shadow:0 0 0 1px #ddd">
   <div style="display:flex;align-items:center;gap:22px;margin-top:30px">
    <img src="${F(f)}" style="width:110px;height:110px;border-radius:50%;box-shadow:0 0 0 1px #ddd">
    <img src="${F(f)}" style="width:40px;height:40px;border-radius:50%"><span style="font-size:14px;font-weight:600">zsgafrica</span>
   </div>
   <div style="font-size:16px;margin-top:18px">${['A · ZSG and the full name (recommended)', 'B · ZSG only', 'C · ZSG and the name, on laterite'][i]}</div></div>`).join('')}
 </div></div>`);

render([
  ...opts.map(([f, bg, ink, n]) => ({ file: path.join(D, f), w: 1080, h: 1080, html: pic(bg, ink, n) })),
  { file: path.join(D, 'profile-picture-options.png'), w: 1500, h: 640, html: preview },
]).catch(e => { console.error(e); process.exit(1); });
