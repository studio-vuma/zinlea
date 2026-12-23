// Instagram launch set in the B + C system (Currents + Monograph). No photography.
// 9 posts (1080x1350), 3 highlight covers (1080x1920), profile picture (1080x1080).
const fs = require('fs');
const path = require('path');
const { OUT, C, wm, page } = require('./base');
const { grain, grainLight, foil, foilText, flow, river, outline, STAGES } = require('./style');
const { render } = require('./render');

const W = 1080, H = 1350;
const D = path.join(OUT, 'instagram', 'launch');

const igCss = `
.c{width:${W}px;height:${H}px}
.mono{font:500 19px 'Albert Sans';letter-spacing:.24em;text-transform:uppercase}
.foot{position:absolute;left:100px;right:100px;bottom:90px;display:flex;justify-content:space-between;align-items:center}
.body{font:300 32px/1.58 'Albert Sans';color:#4a5060}
.navy .body{color:#c3c7d1}
`;
const P = (b) => page(W, H, b, igCss);
const foot = (wmColor, right = '', rightColor = C.muted) =>
  `<div class="foot">${wm(250, wmColor)}<span class="mono" style="color:${rightColor}">${right}</span></div>`;

// ---------- Monograph: sector foil card ----------
const sector = (n, name, angle) => P(`
<div class="c cream">
 <div style="position:absolute;left:0;right:0;top:0;height:820px;background:${foil(angle)}">${grain(.35)}
  <div class="serif" style="position:absolute;right:-40px;bottom:-150px;font-size:820px;font-weight:200;line-height:1;color:rgba(255,248,230,.38);letter-spacing:-.04em">${n}</div>
 </div>
 ${grain(.08)}
 <div style="position:absolute;left:100px;right:100px;top:880px">
  <div class="mono" style="color:${C.muted}">Sector ${n} of 09</div>
  <h1 class="serif" style="font-size:100px;line-height:1.02;margin-top:24px">${name}</h1>
 </div>
 ${foot(C.navy)}
</div>`);

// ---------- 01 · Continental Currents (Currents) ----------
const p01 = P(`
<div class="c navy2" style="background:${C.navy2}">${flow({ y0: -40, n: 70, gap: 7, amp: 80, s: 3, op: .95, sw: 1.3 })}${grainLight()}
 <div style="position:absolute;left:0;right:0;top:500px;bottom:0;background:linear-gradient(${C.navy2}00,${C.navy2} 60px)"></div>
 <div style="position:absolute;left:100px;right:100px;top:570px">
  <div class="mono" style="color:${C.gold}">Continental Currents · Nº 11</div>
  <h1 class="serif" style="font-size:112px;line-height:1;margin-top:34px">A new door<br>in Mauritius.</h1>
  <p class="serif it" style="font-size:54px;color:#c9ccd5;margin-top:28px">And Kenya’s music finds its export market.</p>
  <div style="font:400 20px 'Albert Sans';color:#8a90a0;letter-spacing:.12em;margin-top:44px">17 DECEMBER 2026</div>
 </div>
 ${foot('#aab0bd', 'Every Friday', C.gold)}
</div>`);

// ---------- 02 · statement (Monograph type) ----------
const p02 = P(`
<div class="c cream">${grain(.10)}
 <div class="serif it" style="position:absolute;left:84px;top:150px;font-size:186px;line-height:1;letter-spacing:-.03em">Recognition</div>
 <div class="serif" style="position:absolute;right:100px;top:380px;font-size:128px;line-height:1;text-align:right">is created</div>
 <div class="serif" style="position:absolute;left:100px;top:530px;font-size:128px;line-height:1;color:${C.gold}">deliberately.</div>
 <div style="position:absolute;left:100px;top:760px;width:560px" class="body">It is never left to chance. Markets recognise what they understand, and understanding is shaped by positioning.</div>
 ${foot(C.navy, 'The Positioning Model')}
</div>`);

// ---------- 03, 04, 08 · sectors (Monograph foil) ----------
const p03 = sector('01', 'Critical<br><span class="it">Materials</span>', 118);
const p04 = sector('02', 'Diamonds &amp;<br><span class="it">Precious Resources</span>', 152);
const p08 = sector('03', 'Agro-<br><span class="it">Processing</span>', 96);

// ---------- 05 · Perspectives essay, 6 slides (Monograph) ----------
const p05_1 = P(`
<div class="c navy">${grainLight()}
 ${outline('2030', { size: 520, style: 'left:60px;top:40px' })}
 <div style="position:absolute;left:100px;right:100px;top:640px">
  <div class="mono" style="color:${C.gold}">Perspectives · Essay</div>
  <h1 class="serif" style="font-size:136px;line-height:1;margin-top:30px">Africa’s Grid</h1>
  <p class="serif it" style="font-size:52px;line-height:1.2;color:#c9ccd5;margin-top:30px">What F1’s Rwanda deal means<br>for luxury hospitality.</p>
 </div>
 ${foot('#aab0bd', '01 / 06', '#8a90a0')}
</div>`);

const essaySlide = (big, head, text, num) => P(`
<div class="c cream">${grain(.10)}
 ${outline(big, { size: 560, style: 'right:-30px;top:-40px' })}
 <div style="position:absolute;left:100px;right:100px;top:560px">
  <div class="mono" style="color:${C.gold}">Africa’s Grid</div>
  <h2 class="serif" style="font-size:78px;line-height:1.06;margin-top:26px">${head}</h2>
  <p class="body" style="margin-top:38px">${text}</p>
 </div>
 ${foot(C.navy, num)}
</div>`);
const p05_2 = essaySlide('10', 'A ten-year deal, and a four-year runway.', 'In October 2026, Rwanda and Formula 1 signed for a new African Grand Prix, the first on the continent since 1993. Racing is expected from 2030 at the earliest, on a new circuit in Bugesera.', '02 / 06');
const p05_3 = essaySlide('F1', 'Formula 1 does not bring mass tourism.', 'It brings a small number of visitors who spend several times what an ordinary traveller does: in hospitality, private aviation, chartered transport and fine food.', '03 / 06');
const p05_4 = essaySlide('9', 'The hospitality build is already underway.', 'The Pinnacle Kigali, nine rooms on the Rebero Hills, became Rwanda’s first Small Luxury Hotels of the World property in January 2026. Capital is arriving years before the first race.', '04 / 06');

const p05_5 = P(`
<div class="c navy">${flow({ y0: 60, n: 70, gap: 8, amp: 100, s: 5, op: .85, sw: 1.3 })}${grainLight()}
 <div style="position:absolute;left:0;right:0;bottom:0;height:820px;background:linear-gradient(${C.navy}00,${C.navy} 260px)"></div>
 <div style="position:absolute;left:100px;right:100px;bottom:200px">
  <p class="serif it" style="font-size:78px;line-height:1.14">“The companies that spend that runway building the story, not just the inventory, will own the premium.”</p>
 </div>
 ${foot('#aab0bd', '05 / 06', '#8a90a0')}
</div>`);

const p05_6 = P(`
<div class="c cream">
 <div style="position:absolute;left:0;right:0;top:0;height:760px;background:${foil(140)}">${grain(.35)}
  <div class="serif it" style="position:absolute;left:100px;bottom:70px;font-size:150px;line-height:1;color:rgba(255,248,230,.55)">Read on.</div>
 </div>
 <div style="position:absolute;left:100px;right:100px;top:830px">
  <div class="mono" style="color:${C.muted}">The full essay</div>
  <p class="serif" style="font-size:76px;line-height:1.05;margin-top:24px">zambezistrategy.com</p>
  <p class="serif it" style="font-size:42px;color:${C.muted};margin-top:20px">Perspectives · link in bio</p>
 </div>
 ${foot(C.navy, '06 / 06')}
</div>`);

// ---------- 06 · Positioning Model, 7 slides (Currents river) ----------
const p06_1 = P(`
<div class="c cream">${river({ base: 1080 })}${grain(.10)}
 <div style="position:absolute;left:100px;top:100px">
  <div class="mono" style="color:${C.gold}">The ZSG Positioning Model</div>
  <p class="serif" style="font-size:86px;line-height:1.04;margin-top:30px">From exceptional assets<br><span class="it" style="color:${C.muted}">to enduring recognition.</span></p>
 </div>
 ${foot(C.navy, '01 / 07')}
</div>`);

const stageText = [
  ['Discover what is genuinely exceptional.', 'What already exists that the market has not fully recognised?'],
  ['Define how the market should understand it.', 'How should this be understood?'],
  ['Build confidence through evidence.', 'What gives the market confidence?'],
  ['Introduce the right people to the right opportunity.', 'Who needs to recognise this?'],
  ['Recognition becomes commercial advantage.', 'How does recognition become enduring value?'],
];
const stageSlide = (i) => P(`
<div class="c cream">${grain(.10)}
 ${outline(String(i + 1).padStart(2, '0'), { size: 600, style: 'right:-40px;top:-70px' })}
 <div style="position:absolute;left:100px;right:100px;top:440px">
  <div class="mono" style="color:${C.gold}">Stage ${String(i + 1).padStart(2, '0')} of 05</div>
  <h1 class="serif" style="font-size:${i === 4 ? 120 : 136}px;line-height:1;margin-top:24px">${STAGES[i]}</h1>
  <p class="serif" style="font-size:48px;line-height:1.2;margin-top:34px">${stageText[i][0]}</p>
  <p class="serif it" style="font-size:40px;line-height:1.25;color:${C.muted};margin-top:24px">“${stageText[i][1]}”</p>
 </div>
 <div style="position:absolute;left:0;right:0;top:0;bottom:0;transform:translateY(0)">${river({ base: 1085, slope: .04, active: i, labels: false, lines: 20, amp: .5 })}</div>
 ${foot(C.navy, `${String(i + 2).padStart(2, '0')} / 07`)}
</div>`);

const p06_7 = P(`
<div class="c navy">${flow({ y0: 780, n: 70, gap: 8, amp: 100, s: 9, op: .9, sw: 1.3 })}${grainLight()}
 <div style="position:absolute;left:100px;right:100px;top:200px">
  <p class="serif" style="font-size:96px;line-height:1.06">Recognition is not a marketing outcome.</p>
  <p class="serif it" style="font-size:64px;line-height:1.18;margin-top:36px;${foilText(100)}">It is the result of deliberate strategic positioning.</p>
 </div>
 ${foot('#aab0bd', '07 / 07', '#8a90a0')}
</div>`);

// ---------- 07 · Who writes the brief? (Monograph type) ----------
const p07 = P(`
<div class="c cream">${grain(.10)}
 <div class="serif it" style="position:absolute;left:70px;top:40px;font-size:470px;line-height:.9;letter-spacing:-.03em">Who</div>
 <div class="serif" style="position:absolute;right:100px;top:520px;font-size:150px;line-height:1;text-align:right">writes</div>
 <div class="serif" style="position:absolute;left:100px;top:700px;font-size:150px;line-height:1;color:${C.gold}">the brief?</div>
 <div style="position:absolute;left:100px;width:520px;top:960px" class="body">“Africa has always had the assets. The question is who writes the brief.”</div>
 ${foot(C.navy, 'Zinzile Vuma')}
</div>`);

// ---------- 09 · Introduction, 4 slides ----------
const p09_1 = P(`
<div class="c navy">${flow({ y0: 120, n: 80, gap: 8, amp: 110, s: 1, op: .9, sw: 1.3 })}${grainLight()}
 <div style="position:absolute;left:0;right:0;bottom:0;height:620px;background:linear-gradient(${C.navy}00,${C.navy} 240px)"></div>
 <div style="position:absolute;left:100px;top:100px">${wm(420, '#fff')}</div>
 <div style="position:absolute;left:100px;right:100px;bottom:190px">
  <p class="serif" style="font-size:96px;line-height:1.06">Positioning Africa’s exceptional assets <span class="it" style="${foilText(110)}">for global recognition.</span></p>
 </div>
 <div class="foot"><span class="mono" style="color:#8a90a0">An introduction</span><span class="mono" style="color:#8a90a0">01 / 04</span></div>
</div>`);

const caps = [['Brand Positioning', 'How the market should understand an asset.'], ['Market Access', 'Who needs to recognise it, and how to reach them.'], ['Strategic Advisory', 'Direction grounded in the Positioning Model.'], ['Research &amp; Insight', 'Where an asset sits today, and the gaps ahead.']];
const p09_2 = P(`
<div class="c cream">${grain(.10)}
 ${outline('4', { size: 760, style: 'right:30px;top:-130px' })}
 <div style="position:absolute;left:100px;right:100px;top:120px">
  <div class="mono" style="color:${C.gold}">What we do</div>
  <h2 class="serif" style="font-size:92px;line-height:1.02;margin-top:26px">Four<br>capabilities.<br><span class="it">One method.</span></h2>
 </div>
 <div style="position:absolute;left:100px;right:100px;top:600px">
 ${caps.map(c => `<div style="border-top:1px solid #d9d5cc;padding:22px 0"><div class="serif" style="font-size:52px;line-height:1.1">${c[0]}</div><div style="font:300 26px 'Albert Sans';color:#5a6070;margin-top:6px">${c[1]}</div></div>`).join('')}
 </div>
 ${foot(C.navy, '02 / 04')}
</div>`);

const sectors = ['Critical Materials', 'Diamonds &amp; Precious Resources', 'Agro-Processing', 'Manufacturing', 'Trade &amp; Export', 'Infrastructure Corridors', 'Economic &amp; Investment Zones', 'Tourism &amp; Hospitality', 'Cultural &amp; Creative Industries'];
const p09_3 = P(`
<div class="c navy">${grainLight()}
 ${outline('9', { size: 900, style: 'right:-60px;top:-170px', color: '#3a4566' })}
 <div style="position:absolute;left:100px;right:100px;top:120px">
  <div class="mono" style="color:${C.gold}">Where we work</div>
  <h2 class="serif" style="font-size:92px;line-height:1.02;margin-top:26px">Nine<br><span class="it">sectors.</span></h2>
 </div>
 <div style="position:absolute;left:100px;right:100px;top:500px">
 ${sectors.map((s, i) => `<div style="display:grid;grid-template-columns:64px 1fr;align-items:baseline;padding:11px 0;border-top:1px solid #2a3350"><span class="mono" style="color:${C.gold};font-size:16px">0${i + 1}</span><span class="serif" style="font-size:44px;line-height:1.1">${s}</span></div>`).join('')}
 </div>
 ${foot('#aab0bd', '03 / 04', '#8a90a0')}
</div>`);

const p09_4 = P(`
<div class="c cream">
 <div style="position:absolute;left:0;right:0;top:0;height:640px;background:${foil(130)}">${grain(.35)}
  <div class="serif it" style="position:absolute;left:100px;bottom:60px;font-size:120px;line-height:1;color:rgba(255,248,230,.6)">One standard.</div>
 </div>
 <div style="position:absolute;left:100px;right:100px;top:710px">
  <div class="mono" style="color:${C.gold}">How we work</div>
  <h2 class="serif" style="font-size:76px;line-height:1.05;margin-top:22px">The right expertise for each brief.</h2>
  <p class="body" style="margin-top:28px;font-size:29px">A network of independent specialists, chosen for each piece of work. Clients contract with ZSG, and ZSG stays accountable for the whole.</p>
 </div>
 ${foot(C.navy, '04 / 04')}
</div>`);

// ---------- highlights and profile picture ----------
const hl = (glyph, label, s) => page(1080, 1920, `
<div class="c navy" style="width:1080px;height:1920px">${flow({ w: 1080, h: 1920, y0: 1250, n: 50, gap: 9, amp: 90, s, op: .45 })}${grainLight()}
 <div style="position:absolute;left:0;right:0;top:0;height:1920px;display:flex;align-items:center;justify-content:center">
  <div class="serif" style="font-size:440px;line-height:1;font-weight:300;transform:translateY(-14px);${foilText(115)}">${glyph}</div>
 </div>
 <div class="mono" style="position:absolute;left:0;right:0;bottom:300px;text-align:center;font-size:26px;color:#c9ccd5">${label}</div>
</div>`);

const avatar = page(1080, 1080, `
<div class="c navy" style="width:1080px;height:1080px;display:flex;align-items:center;justify-content:center">${grainLight(.06)}
 <div class="serif" style="font-size:700px;line-height:1;font-weight:300;transform:translateY(-30px);${foilText(115)}">S</div>
</div>`);

const posts = {
  '01': p01, '02': p02, '03': p03, '04': p04,
  '05-1': p05_1, '05-2': p05_2, '05-3': p05_3, '05-4': p05_4, '05-5': p05_5, '05-6': p05_6,
  '06-1': p06_1, '06-2': stageSlide(0), '06-3': stageSlide(1), '06-4': stageSlide(2), '06-5': stageSlide(3), '06-6': stageSlide(4), '06-7': p06_7,
  '07': p07, '08': p08,
  '09-1': p09_1, '09-2': p09_2, '09-3': p09_3, '09-4': p09_4,
};

const jobs = [
  ...Object.entries(posts).map(([n, html]) => ({ file: path.join(D, `${n}.png`), w: W, h: H, html })),
  { file: path.join(OUT, 'instagram', 'highlights', 'highlight-1-perspectives.png'), w: 1080, h: 1920, html: hl('P', 'Perspectives', 2) },
  { file: path.join(OUT, 'instagram', 'highlights', 'highlight-2-currents.png'), w: 1080, h: 1920, html: hl('C', 'Continental Currents', 4) },
  { file: path.join(OUT, 'instagram', 'highlights', 'highlight-3-model.png'), w: 1080, h: 1920, html: hl('M', 'The Model', 6) },
  { file: path.join(OUT, 'instagram', 'profile-picture.png'), w: 1080, h: 1080, html: avatar },
];

module.exports = { jobs, posts };
if (require.main === module) {
  const only = process.argv[2];
  if (!only) for (const f of fs.readdirSync(D)) if (f.endsWith('.png')) fs.unlinkSync(path.join(D, f));
  render(only ? jobs.filter(j => j.file.includes(only)) : jobs).catch(e => { console.error(e); process.exit(1); });
}
