// Instagram launch set: 9 posts (1080x1350), 3 highlight covers (1080x1920), profile picture (1080x1080).
const path = require('path');
const { A, OUT, C, wm, page } = require('./base');
const { render } = require('./render');

const W = 1080, H = 1350;
const D = path.join(OUT, 'instagram', 'launch');

const igCss = `
.c{width:${W}px;height:${H}px}
.pad{position:absolute;inset:0;padding:110px 100px 0}
.foot{position:absolute;left:100px;right:100px;bottom:84px;display:flex;justify-content:space-between;align-items:center;font:500 20px 'Albert Sans';letter-spacing:.22em;text-transform:uppercase}
.k{font-size:22px}
.shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(20,27,45,.42),rgba(20,27,45,0) 28%)}
.body{font:300 34px/1.58 'Albert Sans';color:#4a5060}
.navy .body{color:#b8bdc8}
.prog{position:absolute;left:100px;right:100px;bottom:150px;display:flex;gap:10px}
.prog i{flex:1;height:2px;background:#d9d5cc}
.prog i.on{background:${C.gold}}
`;
const P = (body) => page(W, H, body, igCss);
const foot = (left, right, color = C.muted) =>
  `<div class="foot" style="color:${color}">${left}<span>${right}</span></div>`;
const wmFoot = (color, right) => foot(wm(300, color), right, color);

// ---------- templates ----------
const asset = (img, pos = 'center') => P(`
<div class="c"><img class="bg" src="${A}/${img}" style="object-position:${pos}">
<div class="shade"></div>${wm(300, '#fff', 'position:absolute;left:84px;bottom:84px;opacity:.94')}</div>`);

const statement = ({ text, label, size = 92 }) => P(`
<div class="c cream"><div class="pad" style="display:flex;flex-direction:column;justify-content:center;padding-bottom:120px">
<div class="rule" style="margin-bottom:64px"></div>
<p class="serif it" style="font-size:${size}px;line-height:1.14;color:${C.navy}">${text}</p>
<div class="k" style="margin-top:64px">${label}</div>
</div>${wmFoot(C.muted, '')}</div>`);

// ---------- 01 · textile (asset) ----------
const p01 = asset('insights/african-textile-design-pattern.webp', '50% 50%');

// ---------- 02 · Continental Currents ----------
const p02 = P(`
<div class="c navy"><div class="pad">
<div class="k">Continental Currents · Issue 11</div>
<div style="font:400 22px 'Albert Sans';color:${C.muted};margin-top:18px;letter-spacing:.06em">17 December 2026</div>
<h1 class="serif" style="font-size:104px;line-height:1.02;margin-top:150px">A New Door<br>in Mauritius</h1>
<p class="serif it" style="font-size:52px;line-height:1.18;color:#cfd2da;margin-top:34px">Kenya’s music finds<br>its export market</p>
<div style="position:absolute;left:100px;right:100px;bottom:180px">
 <div style="border-top:1px solid #2c3550;padding:26px 0" class="body">AfDB and the US DFC sign a non-binding co-investment framework in Mauritius</div>
 <div style="border-top:1px solid #2c3550;padding:26px 0" class="body">Kenya’s local-music consumption up 49% in Spotify’s 2026 Wrapped data</div>
</div>
</div>${foot('<span>Every Friday</span>', 'Read the issue · link in bio', C.gold)}</div>`);

// ---------- 03 · firm statement ----------
const p03 = statement({ text: 'Recognition is created deliberately. It is never left to chance.', label: 'The ZSG Positioning Model', size: 96 });

// ---------- 04 · critical materials (asset) ----------
const p04 = asset('sectors/critical-materials.webp', '58% 50%');

// ---------- 05 · Positioning Model (7 slides) ----------
const stages = [
  ['Identify', 'Discover what is genuinely exceptional.', 'What already exists that the market has not fully recognised?', 'Provenance · Heritage · Geography · Craftsmanship · Natural resources · Innovation'],
  ['Position', 'Define how the market should understand it.', 'How should this be understood?', 'Brand positioning · Strategic messaging · Category definition · Competitive differentiation · Luxury narrative'],
  ['Validate', 'Build confidence through evidence.', 'What gives the market confidence?', 'Certifications · Institutional partnerships · Awards · Expert endorsement · Quality standards'],
  ['Connect', 'Introduce the right people to the right opportunity.', 'Who needs to recognise this?', 'Luxury hospitality · Luxury retail · Export markets · Investors · Governments · Industry leaders'],
  ['Realise Value', 'Recognition becomes commercial advantage.', 'How does recognition become enduring value?', 'Premium pricing · International expansion · Strategic partnerships · Investment attraction · Long-term brand equity'],
];
const p05_1 = P(`
<div class="c cream"><div class="pad">
<div class="k">The ZSG Positioning Model</div>
<div class="serif" style="font-size:112px;line-height:1.12;margin-top:170px">
${stages.map((s, i) => `<div${i === 4 ? ` style="color:${C.gold}"` : ''}>${s[0]}</div>`).join('')}
</div>
<p class="serif it" style="font-size:44px;color:${C.muted};margin-top:56px">Five stages, from exceptional assets<br>to enduring recognition.</p>
</div>${wmFoot(C.muted, '01 / 07')}</div>`);

const stageSlide = (s, i) => P(`
<div class="c cream"><div class="pad">
<div class="k">Stage ${String(i + 1).padStart(2, '0')} of 05</div>
<div class="serif" style="font-size:150px;font-weight:200;color:${C.gold};line-height:1;margin-top:200px">${String(i + 1).padStart(2, '0')}</div>
<h1 class="serif" style="font-size:${s[0].length > 10 ? 116 : 128}px;line-height:1;margin-top:18px">${s[0]}</h1>
<p class="serif" style="font-size:52px;line-height:1.2;margin-top:44px;max-width:860px">${s[1]}</p>
<p class="serif it" style="font-size:42px;line-height:1.25;color:${C.muted};margin-top:34px;max-width:860px">“${s[2]}”</p>
<p style="font:400 25px/1.7 'Albert Sans';color:#4a5060;margin-top:52px;max-width:860px">${s[3]}</p>
</div>
<div class="prog">${stages.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
${wmFoot(C.muted, `${String(i + 2).padStart(2, '0')} / 07`)}</div>`);

const p05_7 = P(`
<div class="c navy"><div class="pad" style="display:flex;flex-direction:column;justify-content:center;padding-bottom:140px">
<div class="rule" style="margin-bottom:60px"></div>
<p class="serif" style="font-size:88px;line-height:1.1">Recognition is not a marketing outcome.</p>
<p class="serif it" style="font-size:64px;line-height:1.2;color:${C.gold};margin-top:40px">It is the result of deliberate strategic positioning.</p>
<div class="k" style="margin-top:70px;color:#aab0bd">The full model · link in bio</div>
</div>${wmFoot('#aab0bd', '07 / 07')}</div>`);

// ---------- 06 · Perspectives essay carousel (6 slides) ----------
const p06_1 = P(`
<div class="c navy"><img class="bg" src="${A}/insights/centralkigali.webp" style="object-position:62% 40%">
<div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(20,27,45,.96),rgba(20,27,45,.82) 34%,rgba(20,27,45,0) 66%)"></div>
<div style="position:absolute;left:100px;right:100px;bottom:170px">
 <div class="k" style="color:#d4b98a">Perspectives · Essay</div>
 <h1 class="serif" style="font-size:132px;line-height:1;margin-top:28px">Africa’s Grid</h1>
 <p class="serif it" style="font-size:50px;line-height:1.2;color:#dfe1e7;margin-top:28px">What F1’s Rwanda deal means<br>for luxury hospitality</p>
</div>
${foot('<span>Swipe to read</span>', '01 / 06', '#aab0bd')}</div>`);

const essayPoint = (n, head, text, num) => P(`
<div class="c cream"><div class="pad">
<div class="k">Africa’s Grid · ${n}</div>
<h2 class="serif" style="font-size:80px;line-height:1.08;margin-top:240px;max-width:880px">${head}</h2>
<div class="rule" style="margin-top:60px"></div>
<p class="body" style="margin-top:56px;max-width:860px">${text}</p>
</div>${wmFoot(C.muted, num)}</div>`);

const p06_2 = essayPoint('01', 'A ten-year deal, and a four-year runway.',
  'On 13 October 2026, Rwanda and Formula 1 signed a 10-year agreement for a new African Grand Prix, the sport’s first race on the continent since 1993. Racing is expected from 2030 at the earliest, on a purpose-built circuit in Bugesera, beside Kigali’s new international airport.', '02 / 06');
const p06_3 = essayPoint('02', 'Formula 1 does not bring mass tourism.',
  'It brings a small number of visitors who spend at several multiples of an ordinary traveller, concentrated in hospitality, private aviation, chartered transport and high-end food and beverage. That is a different economy to build for.', '03 / 06');
const p06_4 = essayPoint('03', 'The hospitality build is already underway.',
  'The Pinnacle Kigali opened in January 2026 as the first Rwandan property in Small Luxury Hotels of the World. The Lux Collective has signed for five five-star resorts, three of them in national parks. The capital is arriving years before the first race.', '04 / 06');

const p06_5 = P(`
<div class="c navy"><div class="pad" style="display:flex;flex-direction:column;justify-content:center;padding-bottom:140px">
<div class="rule" style="margin-bottom:60px"></div>
<p class="serif it" style="font-size:76px;line-height:1.16">“The companies that spend that runway building the story, not just the inventory, are the ones that will own the premium.”</p>
<div class="k" style="margin-top:64px">Perspectives · Africa’s Grid</div>
</div>${wmFoot('#aab0bd', '05 / 06')}</div>`);

const p06_6 = P(`
<div class="c cream">
<div style="position:absolute;left:100px;right:100px;top:110px;height:640px;overflow:hidden"><img class="bg" src="${A}/sectors/tourism-hospitality.webp" style="object-position:50% 55%"></div>
<div style="position:absolute;left:100px;right:100px;top:820px">
 <div class="k">Read the full essay</div>
 <p class="serif" style="font-size:72px;line-height:1.08;margin-top:26px">zambezistrategy.com</p>
 <p class="serif it" style="font-size:40px;color:${C.muted};margin-top:18px">Perspectives · link in bio</p>
</div>${wmFoot(C.muted, '06 / 06')}</div>`);

// ---------- 07 · founder quote statement ----------
const p07 = statement({ text: 'Africa has always had the assets. The question is who writes the brief.', label: 'Zinzile Vuma', size: 96 });

// ---------- 08 · diamonds (asset) ----------
const p08 = asset('sectors/diamonds.webp', '62% 50%');

// ---------- 09 · Introduction (4 slides) ----------
const p09_1 = P(`
<div class="c navy"><div class="pad">
${wm(440, '#fff')}
<div style="position:absolute;left:100px;right:100px;bottom:200px">
 <div class="rule" style="margin-bottom:56px"></div>
 <h1 class="serif" style="font-size:98px;line-height:1.08">Positioning Africa’s exceptional assets for global recognition.</h1>
</div>
</div>${foot('<span>An introduction</span>', '01 / 04', '#aab0bd')}</div>`);

const caps = [
  ['Brand Positioning', 'How the market should understand an asset.'],
  ['Market Access', 'Who needs to recognise it, and how to reach them.'],
  ['Strategic Advisory', 'Direction grounded in the Positioning Model.'],
  ['Research &amp; Insight', 'Where an asset sits today, and the gaps ahead.'],
];
const p09_2 = P(`
<div class="c cream"><div class="pad">
<div class="k">What we do</div>
<h2 class="serif" style="font-size:84px;line-height:1.06;margin-top:40px">Four capabilities.<br>One method.</h2>
<div style="margin-top:84px">
${caps.map((c, i) => `<div style="border-top:1px solid #d9d5cc;padding:30px 0;display:grid;grid-template-columns:70px 1fr;align-items:baseline">
<span style="font:500 20px 'Albert Sans';letter-spacing:.2em;color:${C.gold}">0${i + 1}</span>
<div><div class="serif" style="font-size:54px;line-height:1.1">${c[0]}</div><div style="font:300 27px 'Albert Sans';color:#5a6070;margin-top:10px">${c[1]}</div></div></div>`).join('')}
</div>
</div>${wmFoot(C.muted, '02 / 04')}</div>`);

const sectors = ['Critical Materials', 'Diamonds &amp; Precious Resources', 'Agro-Processing', 'Manufacturing', 'Trade &amp; Export', 'Infrastructure Corridors', 'Economic &amp; Investment Zones', 'Tourism &amp; Hospitality', 'Cultural &amp; Creative Industries'];
const p09_3 = P(`
<div class="c navy2"><div class="pad">
<div class="k">Where we work</div>
<h2 class="serif" style="font-size:84px;line-height:1.06;margin-top:40px">Nine sectors.</h2>
<div style="margin-top:70px">
${sectors.map((s, i) => `<div style="display:grid;grid-template-columns:70px 1fr;align-items:baseline;padding:13px 0">
<span style="font:500 20px 'Albert Sans';letter-spacing:.2em;color:${C.gold}">0${i + 1}</span><span class="serif" style="font-size:50px;line-height:1.1">${s}</span></div>`).join('')}
</div>
</div>${wmFoot('#aab0bd', '03 / 04')}</div>`);

const p09_4 = P(`
<div class="c cream"><div class="pad">
<div class="k">How we work</div>
<h2 class="serif" style="font-size:84px;line-height:1.06;margin-top:40px">The right expertise for each brief.</h2>
<p class="body" style="margin-top:48px;max-width:860px">Zambezi Strategy Group brings together a network of independent specialists, chosen for each piece of work. Clients contract with ZSG, and ZSG stays accountable for the whole.</p>
<div class="rule" style="margin-top:64px"></div>
<p class="serif it" style="font-size:52px;line-height:1.22;margin-top:56px;max-width:880px">One method. One standard. Nine sectors.</p>
<div class="k" style="margin-top:64px">zambezistrategy.com · link in bio</div>
</div>${wmFoot(C.muted, '04 / 04')}</div>`);

// ---------- highlight covers (1080x1920) and profile picture ----------
const hl = (glyph, label) => page(1080, 1920, `
<div class="c navy" style="width:1080px;height:1920px;display:flex;flex-direction:column;align-items:center;justify-content:center">
<div class="serif" style="font-size:420px;line-height:1;color:${C.gold};font-weight:300;transform:translateY(-14px)">${glyph}</div>
<div class="k" style="position:absolute;bottom:420px;font-size:28px;color:#aab0bd">${label}</div>
</div>`);

const avatar = page(1080, 1080, `
<div class="c navy" style="width:1080px;height:1080px;display:flex;align-items:center;justify-content:center">
<div class="serif" style="font-size:700px;line-height:1;color:${C.gold};font-weight:300;transform:translateY(-30px)">S</div>
</div>`);

const posts = {
  '01': p01, '02': p02, '03': p03, '04': p04,
  '05-1': p05_1, '05-2': stageSlide(stages[0], 0), '05-3': stageSlide(stages[1], 1), '05-4': stageSlide(stages[2], 2),
  '05-5': stageSlide(stages[3], 3), '05-6': stageSlide(stages[4], 4), '05-7': p05_7,
  '06-1': p06_1, '06-2': p06_2, '06-3': p06_3, '06-4': p06_4, '06-5': p06_5, '06-6': p06_6,
  '07': p07, '08': p08,
  '09-1': p09_1, '09-2': p09_2, '09-3': p09_3, '09-4': p09_4,
};

const jobs = [
  ...Object.entries(posts).map(([n, html]) => ({ file: path.join(D, `${n}.png`), w: W, h: H, html })),
  { file: path.join(OUT, 'instagram', 'highlights', 'highlight-1-perspectives.png'), w: 1080, h: 1920, html: hl('P', 'Perspectives') },
  { file: path.join(OUT, 'instagram', 'highlights', 'highlight-2-currents.png'), w: 1080, h: 1920, html: hl('C', 'Continental Currents') },
  { file: path.join(OUT, 'instagram', 'highlights', 'highlight-3-model.png'), w: 1080, h: 1920, html: hl('M', 'The Model') },
  { file: path.join(OUT, 'instagram', 'profile-picture.png'), w: 1080, h: 1080, html: avatar },
];

module.exports = { jobs, posts };
if (require.main === module) {
  const only = process.argv[2];
  render(only ? jobs.filter(j => j.file.includes(only)) : jobs).catch(e => { console.error(e); process.exit(1); });
}
