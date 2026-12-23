// YouTube (banner, thumbnails, channel mockup), X (header, profile mockup) and the Instagram grid preview.
// Run after instagram.js: the mockups reuse the rendered Instagram images.
const path = require('path');
const { OUT, C, wm, page } = require('./base');
const { grain, grainLight, foil, foilText, flow } = require('./style');
const { render } = require('./render');

const F = (p) => 'file://' + path.join(OUT, p);

// ---------------- YouTube ----------------
const SERIES = 'The Brief, over coffee';
const episodes = [
  { n: '01', title: 'Why ZSG exists', a: 118 },
  { n: '02', title: 'Who writes the brief?', a: 150 },
  { n: '03', title: 'Five stages, plainly', a: 96 },
  { n: '04', title: 'Luxury, in our own words', a: 135 },
];

// Monograph thumbnail: a foil panel with a giant episode number, title on navy.
const thumb = (e) => page(1280, 720, `
<div class="c navy" style="width:1280px;height:720px">${flow({ w: 1280, h: 720, y0: 470, n: 40, gap: 6, amp: 60, s: +e.n + 20, op: .5 })}
 <div style="position:absolute;left:0;top:0;bottom:0;width:520px;overflow:hidden;background:${foil(e.a)}">${grain(.35)}
  <div class="serif" style="position:absolute;left:-30px;bottom:-120px;font-size:620px;font-weight:200;line-height:1;color:rgba(255,248,230,.42);letter-spacing:-.05em">${e.n}</div>
 </div>
 <div style="position:absolute;left:520px;top:0;bottom:0;right:0;padding:72px 70px;display:flex;flex-direction:column">
  <div class="k" style="font-size:24px">${SERIES}</div>
  <div style="font:400 24px 'Albert Sans';color:#aab0bd;letter-spacing:.2em;margin-top:14px">EPISODE ${e.n}</div>
  <div style="flex:1;display:flex;align-items:center"><h1 class="serif" style="font-size:92px;line-height:1.02;color:#fff">${e.title}</h1></div>
  ${wm(280, '#aab0bd')}
 </div>
</div>`);

// Currents banner: gold line field across the full width, text kept inside the 1546x423 safe area.
const banner = page(2560, 1440, `
<div class="c navy" style="width:2560px;height:1440px">${flow({ w: 2560, h: 1440, y0: 330, n: 110, gap: 7, amp: 190, s: 13, op: .85, sw: 1.4, period: 1.8 })}${grainLight()}
 <div style="position:absolute;inset:0;background:radial-gradient(ellipse 900px 330px at 50% 50%,${C.navy} 55%,rgba(20,27,45,0) 100%)"></div>
 <div style="position:absolute;left:507px;top:508px;width:1546px;height:423px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
  ${wm(760, '#fff', '-webkit-mask-position:center;mask-position:center')}
  <div class="serif it" style="font-size:84px;margin-top:46px;line-height:1;${foilText(110)}">${SERIES}</div>
  <div class="k" style="font-size:22px;margin-top:38px;color:#c9ccd5">Unhurried conversations on Africa’s exceptional assets</div>
 </div>
</div>`);

const ytBioShort = 'Unhurried conversations from Zambezi Strategy Group: who we are, what we believe, and how Africa’s exceptional assets earn global recognition.';
const ytChannel = page(1440, 960, `
<div style="width:1440px;height:960px;background:#fff;font-family:Roboto,'Albert Sans',sans-serif;color:#0f0f0f">
 <div style="height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 24px;border-bottom:1px solid #eee">
  <div style="display:flex;align-items:center;gap:18px"><span style="font-size:22px;color:#606060">≡</span><span style="font:600 19px 'Albert Sans';letter-spacing:-.01em">YouTube</span></div>
  <div style="width:560px;height:40px;border:1px solid #ccc;border-radius:20px;padding:0 18px;display:flex;align-items:center;color:#888;font-size:15px">Search</div>
  <div style="width:32px;height:32px;border-radius:50%;background:#ddd"></div>
 </div>
 <div style="width:1284px;margin:0 auto;padding-top:16px">
  <div style="height:207px;border-radius:16px;overflow:hidden;position:relative"><img src="${F('youtube/channel-banner.png')}" style="position:absolute;width:1284px;left:0;top:50%;transform:translateY(-50%)"></div>
  <div style="display:flex;gap:24px;margin-top:24px;align-items:center">
   <img src="${F('instagram/profile-picture.png')}" style="width:160px;height:160px;border-radius:50%">
   <div>
    <div style="font:700 36px 'Albert Sans';letter-spacing:-.01em">Zambezi Strategy Group</div>
    <div style="font-size:14px;color:#606060;margin-top:8px"><b style="color:#0f0f0f">@zsgafrica</b> · — subscribers · 4 videos</div>
    <div style="font-size:14px;color:#606060;margin-top:8px;max-width:760px">${ytBioShort} <b style="color:#0f0f0f">...more</b></div>
    <div style="font-size:14px;margin-top:8px"><span style="color:#065fd4">zambezistrategy.com</span> <span style="color:#606060">and 2 more links</span></div>
    <div style="margin-top:14px;display:inline-block;background:#0f0f0f;color:#fff;border-radius:18px;padding:9px 16px;font-size:14px;font-weight:600">Subscribe</div>
   </div>
  </div>
  <div style="display:flex;gap:28px;margin-top:22px;border-bottom:1px solid #e5e5e5;font:500 16px 'Albert Sans'">
   <span style="padding:12px 0;border-bottom:2px solid #0f0f0f">Home</span><span style="padding:12px 0;color:#606060">Videos</span><span style="padding:12px 0;color:#606060">Shorts</span><span style="padding:12px 0;color:#606060">Playlists</span><span style="padding:12px 0;color:#606060">Posts</span>
  </div>
  <div style="font:700 20px 'Albert Sans';margin-top:26px">${SERIES}</div>
  <div style="font-size:14px;color:#606060;margin-top:4px">Relaxed conversations on what we believe, and how recognition is built.</div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:16px">
   ${episodes.map(e => `<div><div style="position:relative"><img src="${F(`youtube/thumbnails/episode-${e.n}.png`)}" style="width:100%;border-radius:12px;display:block"><span style="position:absolute;right:8px;bottom:8px;background:#000c;color:#fff;font:600 12px 'Albert Sans';padding:3px 6px;border-radius:4px">EP ${e.n}</span></div>
   <div style="font:600 16px/1.35 'Albert Sans';margin-top:12px">${e.title} | ${SERIES}, Episode ${+e.n}</div>
   <div style="font-size:13px;color:#606060;margin-top:6px">Zambezi Strategy Group</div>
   <div style="font-size:13px;color:#606060">${e.n === '01' ? 'Premieres Day 3' : `Week ${+e.n}`}</div></div>`).join('')}
  </div>
 </div>
</div>`);

// ---------------- X ----------------
const xHeader = page(1500, 500, `
<div class="c navy" style="width:1500px;height:500px">${flow({ w: 1500, h: 500, y0: 40, n: 70, gap: 5, amp: 90, s: 17, op: .9, sw: 1.2, period: 1.2 })}${grainLight()}
 <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,27,45,.15) 0%,rgba(20,27,45,.92) 30%,rgba(20,27,45,.92) 78%,rgba(20,27,45,.3) 100%)"></div>
 <div style="position:absolute;left:440px;right:120px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">
  ${wm(400, '#fff')}
  <div class="serif" style="font-size:58px;line-height:1.12;margin-top:38px">Positioning Africa’s exceptional assets<br><span class="it" style="${foilText(110)}">for global recognition.</span></div>
  <div class="k" style="font-size:20px;margin-top:32px">Continental Currents · every Friday</div>
 </div>
</div>`);

const xBio = 'Pan-African luxury brand strategy and market entry. Positioning Africa’s exceptional assets for global recognition. Continental Currents, every Friday.';
const xPost = (time, text, media = '', extra = '') => `
<div style="display:grid;grid-template-columns:48px 1fr;gap:12px;padding:14px 16px;border-bottom:1px solid #eff3f4">
 <img src="${F('instagram/profile-picture.png')}" style="width:40px;height:40px;border-radius:50%">
 <div>${extra}
  <div style="font-size:15px"><b>Zambezi Strategy Group</b> <span style="color:#536471">@zsgafrica · ${time}</span></div>
  <div style="font-size:15px;line-height:1.42;margin-top:2px;white-space:pre-line">${text}</div>
  ${media}
  <div style="display:flex;justify-content:space-between;max-width:420px;color:#536471;font-size:13px;margin-top:12px"><span>Reply</span><span>Repost</span><span>Like</span><span>Share</span></div>
 </div>
</div>`;
const xImg = (src, h = 340, pos = 'center') => `<div style="margin-top:12px;border-radius:16px;overflow:hidden;border:1px solid #cfd9de;height:${h}px"><img src="${src}" style="width:100%;height:100%;object-fit:cover;object-position:${pos};display:block"></div>`;
const xCard = `<div style="margin-top:12px;border-radius:16px;overflow:hidden;border:1px solid #cfd9de;position:relative;height:280px"><img src="${F('instagram/launch/05-1.png')}" style="width:100%;height:100%;object-fit:cover;object-position:50% 70%;display:block"><span style="position:absolute;left:12px;bottom:12px;background:#000a;color:#fff;font-size:13px;padding:2px 6px;border-radius:4px">Africa’s Grid: What F1’s Rwanda Deal Means for Luxury Hospitality</span></div><div style="font-size:13px;color:#536471;margin-top:4px">From zambezistrategy.com</div>`;

const xProfile = page(1200, 2400, `
<div style="width:1200px;min-height:2400px;background:#f7f9f9;display:flex;justify-content:center;font-family:'Albert Sans',sans-serif;color:#0f1419">
 <div style="width:600px;background:#fff;border-left:1px solid #eff3f4;border-right:1px solid #eff3f4">
  <div style="padding:10px 16px"><div style="font:700 20px 'Albert Sans'">Zambezi Strategy Group</div><div style="font-size:13px;color:#536471">— posts</div></div>
  <img src="${F('x/x-header.png')}" style="width:600px;height:200px;display:block">
  <div style="padding:0 16px;position:relative;height:72px">
   <img src="${F('instagram/profile-picture.png')}" style="position:absolute;left:16px;top:-67px;width:134px;height:134px;border-radius:50%;border:4px solid #fff">
   <div style="position:absolute;right:16px;top:12px;background:#0f1419;color:#fff;border-radius:18px;padding:8px 18px;font-weight:700;font-size:15px">Follow</div>
  </div>
  <div style="padding:0 16px 14px;border-bottom:1px solid #eff3f4">
   <div style="font:800 20px 'Albert Sans'">Zambezi Strategy Group</div>
   <div style="font-size:15px;color:#536471">@zsgafrica</div>
   <div style="font-size:15px;line-height:1.4;margin-top:12px">${xBio}</div>
   <div style="font-size:15px;color:#536471;margin-top:12px">Africa · <span style="color:#1d9bf0">zambezistrategy.com</span></div>
   <div style="font-size:15px;color:#536471;margin-top:10px"><b style="color:#0f1419">—</b> Following &nbsp; <b style="color:#0f1419">—</b> Followers</div>
  </div>
  <div style="display:flex;justify-content:space-around;border-bottom:1px solid #eff3f4;font-size:15px;color:#536471">
   <span style="padding:16px 0;color:#0f1419;font-weight:700;border-bottom:4px solid #1d9bf0">Posts</span><span style="padding:16px 0">Replies</span><span style="padding:16px 0">Media</span><span style="padding:16px 0">Likes</span>
  </div>
  ${xPost('Day 1', 'We are Zambezi Strategy Group. We position Africa’s exceptional assets for global recognition.\n\nBrand positioning, market access, strategic advisory and research, across nine sectors.\n\nPerspectives, essays and Continental Currents every Friday at zambezistrategy.com', xImg(F('instagram/launch/09-1.png'), 563), '<div style="font-size:13px;color:#536471;font-weight:700;margin-bottom:4px">Pinned</div>')}
  ${xPost('Day 4', 'Continental Currents, Issue 11.\n\nA new door in Mauritius, and Kenya’s music finds its export market. What moved across African finance and culture this week, and what it means for brand strategy. 1/6', xImg(F('instagram/launch/01.png'), 563) + '<div style="font-size:15px;color:#1d9bf0;margin-top:10px">Show this thread</div>')}
  ${xPost('Day 2', '“Africa has always had the assets. The question is who writes the brief.”\n\nZinzile Vuma', xImg(F('instagram/launch/07.png'), 563))}
  ${xPost('Day 1', 'Formula 1 does not bring mass tourism. It brings a small number of visitors who spend at several multiples of an ordinary traveller.\n\nOn F1’s Rwanda deal, and the four-year runway it gives Kigali’s luxury hospitality.', xCard)}
 </div>
</div>`);

// ---------------- Instagram grid preview ----------------
const gridOrder = [['09-1', 1], ['08', 0], ['07', 0], ['06-1', 1], ['05-1', 1], ['04', 0], ['03', 0], ['02', 0], ['01', 0]];
const igBio = 'Pan-African luxury brand strategy &amp; market entry.<br>Positioning Africa’s exceptional assets for global recognition.<br>Continental Currents, every Friday.';
const igPreview = page(1400, 1600, `
<div style="width:1400px;height:1260px;background:#e9e6e0;display:flex;gap:70px;padding:60px 70px;justify-content:center;font-family:'Albert Sans'">
 <div style="width:450px;background:#fff;border-radius:46px;overflow:hidden;border:10px solid #111;box-shadow:0 40px 80px -30px #0005;align-self:flex-start">
  <div style="display:flex;justify-content:space-between;padding:14px 24px 4px;font-size:14px;font-weight:600"><span>9:41</span><span></span></div>
  <div style="padding:8px 18px 12px;font-weight:700;font-size:19px">zsgafrica</div>
  <div style="display:flex;align-items:center;gap:26px;padding:4px 18px">
   <img src="${F('instagram/profile-picture.png')}" style="width:86px;height:86px;border-radius:50%;box-shadow:0 0 0 2px #fff,0 0 0 3.5px #d4d4d4">
   <div style="display:flex;flex:1;justify-content:space-around;text-align:center;font-size:13px"><div><b style="display:block;font-size:17px">9</b>posts</div><div><b style="display:block;font-size:17px">—</b>followers</div><div><b style="display:block;font-size:17px">—</b>following</div></div>
  </div>
  <div style="padding:12px 18px 0;font-size:13.5px;line-height:1.45"><b>Zambezi Strategy Group</b><div style="color:#737373">Consulting agency</div>${igBio}<div style="color:#00376b;font-weight:600">zambezistrategy.com</div></div>
  <div style="display:flex;gap:6px;padding:12px 18px"><div style="flex:1;background:#efefef;border-radius:8px;text-align:center;padding:8px;font-size:13px;font-weight:600">Follow</div><div style="flex:1;background:#efefef;border-radius:8px;text-align:center;padding:8px;font-size:13px;font-weight:600">Message</div></div>
  <div style="display:flex;gap:18px;padding:6px 18px 14px">
   ${[['highlight-1-perspectives', 'Perspectives'], ['highlight-2-currents', 'Currents'], ['highlight-3-model', 'The Model']].map(([f, l]) => `<div style="text-align:center;font-size:11.5px;width:64px"><div style="width:64px;height:64px;border-radius:50%;overflow:hidden;box-shadow:0 0 0 2px #fff,0 0 0 3px #d4d4d4;margin-bottom:6px"><img src="${F(`instagram/highlights/${f}.png`)}" style="width:100%;height:100%;object-fit:cover"></div>${l}</div>`).join('')}
  </div>
  <div style="border-top:1px solid #dbdbdb;height:42px"></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">
   ${gridOrder.map(([f, multi]) => `<div style="aspect-ratio:4/5;position:relative;overflow:hidden"><img src="${F(`instagram/launch/${f}.png`)}" style="width:100%;height:100%;display:block">${multi ? '<span style="position:absolute;top:7px;right:7px;width:12px;height:12px;border:1.5px solid #fff;border-radius:2px;box-shadow:2px -2px 0 0 #0003"></span>' : ''}</div>`).join('')}
  </div>
  <div style="height:30px"></div>
 </div>
 <div style="width:620px;padding-top:30px">
  <div class="k" style="font-size:13px">Instagram · @zsgafrica · Day 1</div>
  <h1 class="serif" style="font-size:54px;line-height:1.04;margin-top:18px">The grid on launch day.</h1>
  <p style="font:300 16px/1.65 'Albert Sans';color:#4a5060;margin-top:18px">Nine posts, published in three batches on Day 1. Instagram shows the newest post first, so post 09 (the introduction) sits top-left and post 01 bottom-right. Each batch completes one row, so the profile never looks half-finished.</p>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:30px">
   ${gridOrder.map(([f]) => `<div style="position:relative"><img src="${F(`instagram/launch/${f}.png`)}" style="width:100%;display:block;opacity:.96"><span style="position:absolute;left:8px;top:8px;background:#141b2d;color:#fff;font:600 13px 'Albert Sans';padding:4px 8px;border-radius:3px">${f.slice(0, 2)}</span></div>`).join('')}
  </div>
  <div style="margin-top:28px;display:grid;gap:10px;font-size:15px;color:#1a1f2e">
   <div><b>09:00</b> &nbsp; Row 3: post 01, then 02, then 03</div>
   <div><b>12:30</b> &nbsp; Row 2: post 04, then 05, then 06</div>
   <div><b>18:30</b> &nbsp; Row 1: post 07, then 08, then 09</div>
  </div>
 </div>
</div>`);


// ---------------- LinkedIn ----------------
const liCover = page(1128, 191, `
<div class="c navy" style="width:1128px;height:191px">${flow({ w: 1128, h: 191, y0: -10, n: 50, gap: 4, amp: 40, s: 19, op: .9, sw: 1, period: .9 })}
 <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,27,45,.2) 0%,rgba(20,27,45,.92) 30%,rgba(20,27,45,.92) 85%,rgba(20,27,45,.4) 100%)"></div>
 <div style="position:absolute;left:300px;right:60px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center">
  <div class="serif" style="font-size:34px;line-height:1.12">Positioning Africa’s exceptional assets <span class="it" style="${foilText(110)}">for global recognition.</span></div>
  <div class="k" style="font-size:12px;margin-top:16px">Perspectives · Continental Currents every Friday</div>
 </div>
</div>`);
const liTagline = 'Pan-African luxury brand strategy and market entry. Positioning Africa’s exceptional assets for global recognition.';
const liPost = (when, text, img) => `<div style="background:#fff;border:1px solid #e0dfdc;border-radius:8px;margin-top:10px">
 <div style="display:flex;gap:10px;padding:12px 16px 0"><img src="${F('instagram/profile-picture.png')}" style="width:48px;height:48px"><div><div style="font-weight:600;font-size:14px">Zambezi Strategy Group</div><div style="font-size:12px;color:#666">— followers · ${when}</div></div></div>
 <div style="font-size:14px;line-height:1.45;padding:10px 16px;white-space:pre-line">${text}</div>
 <img src="${img}" style="width:100%;display:block">
 <div style="display:flex;justify-content:space-around;color:#666;font-size:14px;font-weight:600;padding:10px 0;border-top:1px solid #e0dfdc"><span>Like</span><span>Comment</span><span>Repost</span><span>Send</span></div></div>`;
const liPage = page(1128, 1700, `
<div style="width:1128px;min-height:1700px;background:#f4f2ee;font-family:'Albert Sans',sans-serif;color:#191919;padding:24px 0">
 <div style="width:800px;margin:0 auto">
  <div style="background:#fff;border:1px solid #e0dfdc;border-radius:8px;overflow:hidden">
   <img src="${F('linkedin/linkedin-cover.png')}" style="width:800px;display:block">
   <div style="padding:0 24px 20px;position:relative">
    <img src="${F('instagram/profile-picture.png')}" style="width:128px;height:128px;border:4px solid #fff;margin-top:-64px;display:block">
    <div style="font:600 26px 'Albert Sans';margin-top:12px">Zambezi Strategy Group</div>
    <div style="font-size:15px;margin-top:4px">${liTagline}</div>
    <div style="font-size:13px;color:#666;margin-top:6px">Business Consulting and Services · — followers</div>
    <div style="display:flex;gap:8px;margin-top:14px"><span style="background:#0a66c2;color:#fff;border-radius:16px;padding:6px 16px;font-weight:600;font-size:15px">+ Follow</span><span style="border:1px solid #0a66c2;color:#0a66c2;border-radius:16px;padding:6px 16px;font-weight:600;font-size:15px">Visit website</span></div>
   </div>
   <div style="display:flex;gap:26px;padding:0 24px;border-top:1px solid #e0dfdc;font-size:15px;color:#666;font-weight:600"><span style="padding:12px 0;color:#01754f;border-bottom:2px solid #01754f">Home</span><span style="padding:12px 0">About</span><span style="padding:12px 0">Posts</span><span style="padding:12px 0">People</span></div>
  </div>
  <div style="background:#fff;border:1px solid #e0dfdc;border-radius:8px;margin-top:10px;padding:20px 24px">
   <div style="font:600 19px 'Albert Sans'">About</div>
   <div style="font-size:14px;line-height:1.5;margin-top:8px">Zambezi Strategy Group is a pan-African luxury brand strategy and market-entry firm. We help Africa’s exceptional products, places, businesses and institutions earn the recognition they deserve, through the ZSG Positioning Model: Identify, Position, Validate, Connect, Realise Value. ZSG works through a network of independent specialists, chosen for each brief. Perspectives essays monthly; Continental Currents every Friday.</div>
  </div>
  ${liPost('1w', 'Continental Currents, Issue 11: a new door in Mauritius, and Kenya’s music finds its export market.\n\nOur weekly review of what is genuinely moving across African art, music and finance, read for what it means for brand strategy. Every item sourced. Read it at zambezistrategy.com', F('instagram/launch/01.png'))}
 </div>
</div>`);

const jobs = [
  { file: path.join(OUT, 'youtube', 'channel-banner.png'), w: 2560, h: 1440, html: banner },
  ...episodes.map(e => ({ file: path.join(OUT, 'youtube', 'thumbnails', `episode-${e.n}.png`), w: 1280, h: 720, html: thumb(e) })),
  { file: path.join(OUT, 'youtube', 'channel-mockup.png'), w: 1440, h: 960, html: ytChannel },
  { file: path.join(OUT, 'x', 'x-header.png'), w: 1500, h: 500, html: xHeader },
  { file: path.join(OUT, 'x', 'x-profile-mockup.png'), w: 1200, h: 2400, html: xProfile, fullPage: true },
  { file: path.join(OUT, 'linkedin', 'linkedin-cover.png'), w: 1128, h: 191, html: liCover },
  { file: path.join(OUT, 'linkedin', 'linkedin-page-mockup.png'), w: 1128, h: 1700, html: liPage, fullPage: true },
  { file: path.join(OUT, 'instagram', 'grid-preview.png'), w: 1400, h: 1260, html: igPreview },
];

module.exports = { jobs };
if (require.main === module) {
  const only = process.argv[2];
  render(only ? jobs.filter(j => j.file.includes(only)) : jobs).catch(e => { console.error(e); process.exit(1); });
}
