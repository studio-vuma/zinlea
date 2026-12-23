// First Instagram post in the Swatches style: the Positioning Model as a 7-slide carousel,
// plus the profile picture. Output: instagram/first-post/
const path = require('path');
const { OUT, wm, page } = require('./base');
const { grain } = require('./style');
const { render } = require('./render');

const W = 1080, H = 1350, N = '#141b2d', WHITE = '#fbfaf7';
const D = path.join(OUT, 'instagram', 'first-post');
const css = `.c{width:${W}px;height:${H}px}.lab{font:500 18px 'Albert Sans';letter-spacing:.18em;text-transform:uppercase}`;
const P = (b) => page(W, H, b, css);

// The five swatches: one African material per stage.
const S = [
  { stage: 'Identify', line: 'Discover what is genuinely exceptional.', q: 'What already exists that the market has not fully recognised?', mat: 'Malachite', place: 'Katanga, DR Congo', bg: '#2f5d50', ink: WHITE },
  { stage: 'Position', line: 'Define how the market should understand it.', q: 'How should this be understood?', mat: 'Kimberlite', place: 'Kimberley, South Africa', bg: '#5d6670', ink: WHITE },
  { stage: 'Validate', line: 'Build confidence through evidence.', q: 'What gives the market confidence?', mat: 'Laterite', place: 'West Africa', bg: '#a4553a', ink: WHITE },
  { stage: 'Connect', line: 'Introduce the right people to the right opportunity.', q: 'Who needs to recognise this?', mat: 'Kalahari', place: 'Botswana', bg: '#c9b08f', ink: N },
  { stage: 'Realise Value', line: 'Recognition becomes commercial advantage.', q: 'How does recognition become enduring value?', mat: 'Ink', place: 'Zambezi Strategy Group', bg: N, ink: WHITE },
];

const chip = (name, left, right, n) => `<div style="position:absolute;left:0;right:0;bottom:0;height:250px;background:${WHITE};padding:52px 90px 0">
 <div style="display:flex;justify-content:space-between;align-items:baseline"><div class="serif" style="font-size:58px;line-height:1;color:${N}">${name}</div><div class="lab" style="color:#9aa0ab">${n}</div></div>
 <div style="display:flex;justify-content:space-between;margin-top:22px"><div class="lab" style="color:#5b6170">${left}</div><div class="lab" style="color:#5b6170">${right}</div></div></div>`;

// 1 · cover: the five swatches side by side
const cover = P(`<div class="c" style="background:${WHITE}">
 ${S.map((s, i) => `<div style="position:absolute;top:0;bottom:250px;left:${i * 216}px;width:216px;background:${s.bg}">
  <div style="position:absolute;left:22px;right:10px;bottom:34px;color:${s.ink}"><div class="lab" style="font-size:14px;opacity:.85">0${i + 1}</div><div class="serif" style="font-size:${i === 4 ? 30 : 34}px;line-height:1.05;margin-top:8px">${s.stage}</div></div></div>`).join('')}
 ${grain(.18)}
 ${chip('Five stages', 'The ZSG Positioning Model', 'Swipe', '01 / 07')}</div>`);

// 2–6 · one stage per slide, in its material colour
const stage = (s, i) => P(`<div class="c" style="background:${s.bg}">${grain(.22)}
 <div style="position:absolute;left:90px;top:90px;right:90px;display:flex;justify-content:space-between;align-items:center">${wm(260, s.ink === N ? N : 'rgba(255,255,255,.88)')}<span class="lab" style="color:${s.ink};opacity:.75">Stage 0${i + 1} of 05</span></div>
 <div style="position:absolute;left:90px;right:90px;top:340px;color:${s.ink}">
  <div class="serif" style="font-size:${i === 4 ? 128 : 140}px;line-height:1;letter-spacing:-.02em">${s.stage}</div>
  <p class="serif" style="font-size:${s.line.length > 40 ? 45 : 50}px;line-height:1.2;margin-top:44px;max-width:900px">${s.line}</p>
  <p class="serif it" style="font-size:40px;line-height:1.3;margin-top:28px;max-width:860px;opacity:.78">“${s.q}”</p>
 </div>
 ${chip(s.mat, s.place, s.stage, `0${i + 2} / 07`)}</div>`);

// 7 · closing
const closing = P(`<div class="c" style="background:${N}">${grain(.2)}
 <div style="position:absolute;left:90px;top:90px">${wm(260, 'rgba(255,255,255,.88)')}</div>
 <div style="position:absolute;left:90px;right:110px;top:380px;color:${WHITE}">
  <div class="serif" style="font-size:96px;line-height:1.05">Recognition is created deliberately.</div>
  <div class="serif it" style="font-size:56px;line-height:1.2;margin-top:34px;opacity:.75">It is never left to chance.</div>
 </div>
 ${chip('Read the full model', 'zambezistrategy.com', 'Link in bio', '07 / 07')}</div>`);

// profile picture: off-white S on ink, no gold
const avatar = page(1080, 1080, `<div class="c" style="width:1080px;height:1080px;background:${N};display:flex;align-items:center;justify-content:center">${grain(.2)}
 <div class="serif" style="font-size:700px;line-height:1;font-weight:300;color:${WHITE};transform:translateY(-30px)">S</div></div>`);

const jobs = [
  { file: path.join(D, '01-1.png'), w: W, h: H, html: cover },
  ...S.map((s, i) => ({ file: path.join(D, `01-${i + 2}.png`), w: W, h: H, html: stage(s, i) })),
  { file: path.join(D, '01-7.png'), w: W, h: H, html: closing },
  { file: path.join(D, 'profile-picture.png'), w: 1080, h: 1080, html: avatar },
];
render(jobs).catch(e => { console.error(e); process.exit(1); });
