// Continental Currents for TikTok: a faceless, graphic, news-desk style short (1080x1920, 30fps).
// Each frame is drawn by setT(t) in the page, screenshotted by Playwright, then encoded with ffmpeg.
// Usage: node src/tiktok.js            -> tiktok/currents-11.mp4 + stills
//        node src/tiktok.js stills     -> stills only (fast check)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const { OUT, wm, page } = require('./base');
const { grain } = require('./style');

const W = 1080, H = 1920, FPS = 30;
const C = { ink: '#141b2d', mal: '#2f5d50', kim: '#5d6670', lat: '#a4553a', sand: '#c9b08f', white: '#fbfaf7' };
const DIR = path.join(OUT, 'tiktok');

// TikTok covers roughly the top 150px, the bottom 420px and a 140px column on the right.
// All content sits inside x 80–940, y 170–1500.
// Each scene: [start, end, background]. Elements inside use data-in / data-out (seconds, absolute).
const SCENES = [
  [0, 3.6, C.ink], [3.6, 6.4, C.ink], [6.4, 16.2, C.mal], [16.2, 21.6, C.kim],
  [21.6, 28.4, C.lat], [28.4, 34.4, C.lat], [34.4, 38.5, C.ink],
];
const DUR = 38.5;

const el = (tIn, tOut, style, html, kind = 'up') =>
  `<div class="a" data-in="${tIn}" data-out="${tOut}" data-k="${kind}" style="${style}">${html}</div>`;
const lab = (t, s = 22) => `<span class="lab" style="font-size:${s}px">${t}</span>`;

const scene = (i, inner) => {
  const [a, b, bg] = SCENES[i];
  return `<div class="scene" data-in="${a}" data-out="${b}" style="background:${bg}">${inner}</div>`;
};

const body = `
${scene(0, `
 ${el(0, 3.4, 'left:80px;top:560px', lab('Zambezi Strategy Group · Every Friday'))}
 ${el(0.1, 3.4, 'left:74px;top:620px;font:300 150px/0.98 Newsreader;color:#fbfaf7;letter-spacing:-.02em', 'Continental<br>Currents')}
 ${el(0.5, 3.4, 'left:80px;top:960px;font:300 34px/1.45 Albert Sans;color:rgba(255,255,255,.8);width:760px', 'What moved across African finance and culture this week, and what it means for brand strategy.')}
 ${el(0.2, 3.4, 'right:150px;top:300px;font:200 300px/1 Albert Sans;color:rgba(255,255,255,.12);letter-spacing:-.05em', '11', 'fade')}
`)}
${scene(1, `
 ${el(3.7, 6.3, 'left:80px;top:470px', lab('This week · Two stories'))}
 ${el(3.9, 6.3, 'left:80px;right:140px;top:540px;border-top:2px solid rgba(255,255,255,.85);padding-top:34px', `<div class="row"><span class="num">01</span><span class="t">A new door in Mauritius.</span></div><div class="tag" style="background:${C.mal}">Finance</div>`)}
 ${el(4.4, 6.3, 'left:80px;right:140px;top:860px;border-top:1px solid rgba(255,255,255,.35);padding-top:34px', `<div class="row"><span class="num">02</span><span class="t">Kenya’s music finds its export market.</span></div><div class="tag" style="background:${C.lat}">Culture</div>`)}
`)}
${scene(2, `
 ${el(6.5, 16.1, 'left:80px;top:300px', lab('01 · Finance · Mauritius'))}
 ${el(6.6, 16.1, 'left:76px;right:140px;top:350px;font:300 112px/1 Newsreader;color:#fbfaf7;letter-spacing:-.02em', 'A new door in Mauritius.')}
 ${el(7.8, 16.1, 'left:80px;right:140px;top:640px', `<div class="card"><div class="k">Signed</div><div class="v">African Development Bank <span style="opacity:.6">×</span> US DFC</div></div>`)}
 ${el(8.8, 16.1, 'left:80px;width:420px;top:830px', `<div class="card"><div class="k">Date</div><div class="v big">7 Dec</div></div>`)}
 ${el(9.3, 16.1, 'left:520px;right:140px;top:830px', `<div class="card"><div class="k">Term</div><div class="v big">2 years</div></div>`)}
 ${el(10.2, 16.1, 'left:80px;right:140px;top:1040px', `<div class="card"><div class="k">Type</div><div class="v">Non-binding co-investment framework</div></div>`)}
 ${el(11.4, 16.1, 'left:80px;right:140px;top:1230px', `<div class="k" style="color:rgba(255,255,255,.7);margin-bottom:16px">Covers</div><div class="chips">${['Energy', 'Transport', 'Critical minerals', 'Agriculture'].map((c, i) => `<span class="chip a" data-in="${11.6 + i * .25}" data-out="16.1" data-k="pop">${c}</span>`).join('')}</div>`)}
`)}
${scene(3, `
 ${el(16.3, 21.5, 'left:80px;top:300px', lab('01 · The catch'))}
 ${el(16.4, 21.5, 'left:76px;right:140px;top:360px;font:300 100px/1.02 Newsreader;color:#fbfaf7;letter-spacing:-.02em', 'No money is committed to any named project.')}
 ${el(17.8, 21.5, 'left:80px;right:140px;top:760px', `<div class="card"><div class="k">Next</div><div class="v">Each investment needs its own approval. Progress is reviewed in Abidjan, 2027.</div></div>`)}
 ${el(19.0, 21.5, 'left:80px;right:140px;top:1080px;border-left:4px solid #fbfaf7;padding-left:30px;font:italic 200 54px/1.2 Newsreader;color:#fbfaf7', 'A structure for future financing, not financing itself.')}
`)}
${scene(4, `
 ${el(21.7, 28.3, 'left:80px;top:300px', lab('02 · Culture · Kenya'))}
 ${el(21.8, 28.3, 'left:76px;right:140px;top:350px;font:300 100px/1.02 Newsreader;color:#fbfaf7;letter-spacing:-.02em', 'Kenya’s music finds its export market.')}
 ${el(23.0, 28.3, 'left:66px;top:640px;font:200 300px/1 Albert Sans;color:#fbfaf7;letter-spacing:-.05em', '+<span class="count" data-from="0" data-to="49" data-t0="23.1" data-t1="24.6">0</span>%', 'fade')}
 ${el(24.0, 28.3, 'left:80px;right:140px;top:980px;font:300 40px/1.35 Albert Sans;color:#fbfaf7', 'Kenyan local-music consumption, year on year.')}
 ${el(25.2, 28.3, 'left:80px;right:140px;top:1130px;border-top:1px solid rgba(255,255,255,.4);padding-top:22px;font:300 26px/1.5 Albert Sans;color:rgba(255,255,255,.75)', 'Source: Spotify 2026 Wrapped. The figure doesn’t specify streams, listeners or hours.')}
`)}
${scene(5, `
 ${el(28.5, 34.3, 'left:80px;top:300px', lab('02 · The sharper finding'))}
 ${el(28.6, 34.3, 'left:76px;right:140px;top:350px;font:300 120px/1 Newsreader;color:#fbfaf7;letter-spacing:-.02em', 'Reach.')}
 ${el(29.2, 34.3, 'left:80px;right:140px;top:520px;font:300 38px/1.4 Albert Sans;color:#fbfaf7', 'Sofiya Nzau: Kenya’s most-exported artist of 2026.')}
 ${el(29.8, 34.3, 'left:80px;right:140px;top:700px', `
   <div class="k" style="color:rgba(255,255,255,.75)">Streams abroad</div>
   <div class="barrow"><div class="bar a" data-in="30.0" data-out="34.3" data-k="grow" style="width:100%;background:#fbfaf7"></div></div>
   <div class="barlab">Sofiya Nzau <b>3.7</b></div>
   <div class="barrow"><div class="bar a" data-in="30.4" data-out="34.3" data-k="grow" style="width:27%;background:rgba(255,255,255,.45)"></div></div>
   <div class="barlab">Next-ranked act <b>1</b></div>`)}
 ${el(31.8, 34.3, 'left:80px;right:140px;top:1180px;border-left:4px solid #fbfaf7;padding-left:30px;font:italic 200 50px/1.2 Newsreader;color:#fbfaf7', 'Export strength and home-chart position are two different measures.')}
`)}
${scene(6, `
 ${el(34.6, 38.5, 'left:80px;top:560px', lab('Read the full issue, every source linked'))}
 ${el(34.8, 38.5, 'left:76px;right:140px;top:620px;font:300 96px/1.05 Newsreader;color:#fbfaf7;letter-spacing:-.02em', 'zambezistrategy.com')}
 ${el(35.4, 38.5, 'left:80px;top:820px;font:300 36px/1.4 Albert Sans;color:rgba(255,255,255,.8)', 'A new edition every Friday.')}
 ${el(35.8, 38.5, 'left:80px;top:1060px', '<div style="font:300 150px/1 Newsreader;color:#fbfaf7;letter-spacing:.02em">ZSG</div>', 'fade')}
`)}

<!-- persistent chrome -->
<div style="position:absolute;left:80px;right:140px;top:170px;display:flex;justify-content:space-between;align-items:center;z-index:5">
 ${wm(250, 'rgba(255,255,255,.9)')}
 <span class="lab" style="font-size:20px">Currents · Nº 11</span>
</div>
<div style="position:absolute;left:80px;right:140px;top:222px;display:flex;gap:8px;z-index:5">
 ${SCENES.map(([a, b]) => `<div style="flex:${b - a};height:4px;background:rgba(255,255,255,.25)"><div class="prog" data-a="${a}" data-b="${b}" style="height:100%;width:0;background:#fbfaf7"></div></div>`).join('')}
</div>
<div style="position:absolute;left:0;right:0;top:1500px;height:64px;background:rgba(10,14,26,.55);overflow:hidden;z-index:5;display:flex;align-items:center">
 <div style="flex:none;height:100%;padding:0 26px;background:#fbfaf7;color:${C.ink};display:flex;align-items:center;font:600 20px 'Albert Sans';letter-spacing:.16em;z-index:2">CURRENTS</div>
 <div id="tick" style="white-space:nowrap;font:500 22px 'Albert Sans';letter-spacing:.14em;color:rgba(255,255,255,.88);padding-left:30px">${Array(4).fill('MAURITIUS · AFDB × US DFC · TWO-YEAR FRAMEWORK · ENERGY · TRANSPORT · CRITICAL MINERALS · AGRICULTURE · NEXT REVIEW ABIDJAN 2027 · KENYA · LOCAL MUSIC +49% YoY · EXPORT REACH 3.7 : 1 · ').join('')}</div>
</div>
${grain(.16)}
`;

const css = `
.scene{position:absolute;inset:0;opacity:0}
.a{position:absolute;opacity:0;will-change:transform,opacity}
.chip.a,.bar.a{position:relative}
.lab{font:500 22px 'Albert Sans';letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.78)}
.row{display:flex;gap:30px;align-items:baseline}.num{font:500 24px 'Albert Sans';letter-spacing:.16em;color:rgba(255,255,255,.6)}
.t{font:300 76px/1.04 Newsreader;color:#fbfaf7;letter-spacing:-.01em}
.tag{display:inline-block;margin:26px 0 0 84px;padding:10px 18px;font:500 18px 'Albert Sans';letter-spacing:.16em;text-transform:uppercase;color:#fbfaf7;border:1px solid rgba(255,255,255,.4)}
.card{border-top:1px solid rgba(255,255,255,.45);padding-top:20px}
.k{font:500 20px 'Albert Sans';letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.7)}
.v{font:300 48px/1.2 'Albert Sans';color:#fbfaf7;margin-top:12px}.v.big{font-size:96px;font-weight:200;letter-spacing:-.03em;line-height:1}
.chips{display:flex;flex-wrap:wrap;gap:14px}.chip{display:inline-block;padding:14px 24px;border:1px solid rgba(255,255,255,.6);font:400 30px 'Albert Sans';color:#fbfaf7}
.barrow{height:84px;background:rgba(255,255,255,.08);margin-top:22px}.bar{height:100%;transform-origin:left}
.barlab{font:300 32px 'Albert Sans';color:#fbfaf7;margin-top:12px}.barlab b{font-weight:500;margin-left:12px}
`;

const script = `
const ease = x => x<0?0:x>1?1:1-Math.pow(1-x,3);
window.setT = (t) => {
  document.querySelectorAll('.scene').forEach(s => {
    const a=+s.dataset.in,b=+s.dataset.out, f=0.35;
    s.style.opacity = t<a||t>=b+ (b>=${DUR}-0.01?1:0) ? 0 : Math.min(1, a===0?1:(t-a)/f);
    s.style.zIndex = t>=a&&t<b ? 2 : 1;
    if (t>=b && t<b+0.35 && b<${DUR}) { s.style.opacity = 1; s.style.zIndex = 1; }
  });
  document.querySelectorAll('.a').forEach(e => {
    const a=+e.dataset.in,b=+e.dataset.out,k=e.dataset.k;
    const p=ease((t-a)/0.6), q=ease((b-t)/0.25);
    const v=Math.min(p,q);
    if (k==='grow') { e.style.opacity = v>0?1:0; e.style.transform='scaleX('+ease((t-a)/1.1)+')'; return; }
    e.style.opacity=v;
    e.style.transform = k==='up' ? 'translateY('+(1-p)*40+'px)' : k==='pop' ? 'scale('+(0.92+0.08*p)+')' : 'none';
  });
  document.querySelectorAll('.count').forEach(c => {
    const x=ease((t-c.dataset.t0)/(c.dataset.t1-c.dataset.t0));
    c.textContent=Math.round(+c.dataset.from + x*(c.dataset.to-c.dataset.from));
  });
  document.querySelectorAll('.prog').forEach(p => {
    const a=+p.dataset.a,b=+p.dataset.b; p.style.width = Math.max(0,Math.min(1,(t-a)/(b-a)))*100+'%';
  });
  document.getElementById('tick').style.transform='translateX('+(-t*90)+'px)';
};`;

async function main() {
  const stillsOnly = process.argv[2] === 'stills';
  fs.mkdirSync(DIR, { recursive: true });
  const html = page(W, H, body, css).replace('</body>', `<script>${script}</script></body>`);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tt-'));
  fs.writeFileSync(path.join(tmp, 'v.html'), html);
  const browser = await chromium.launch();
  const pg = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await pg.goto('file://' + path.join(tmp, 'v.html'));
  await pg.evaluate(() => document.fonts.ready);

  // Stills: one frame from each scene, for review and as the cover.
  const stillT = [2.6, 5.8, 13.5, 20.5, 27.0, 33.5, 37.5];
  for (const [i, t] of stillT.entries()) {
    await pg.evaluate(t => setT(t), t);
    await pg.screenshot({ path: path.join(DIR, `currents-11-frame-${i + 1}.png`) });
  }
  if (!stillsOnly) {
    const fdir = path.join(tmp, 'f');
    fs.mkdirSync(fdir);
    const n = Math.round(DUR * FPS);
    for (let i = 0; i < n; i++) {
      await pg.evaluate(t => setT(t), i / FPS);
      await pg.screenshot({ path: path.join(fdir, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
    }
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(fdir, '%05d.jpg'),
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-movflags', '+faststart',
      path.join(DIR, 'currents-11.mp4')]);
    console.log('rendered tiktok/currents-11.mp4', n, 'frames');
  }
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
}
main().catch(e => { console.error(e); process.exit(1); });
