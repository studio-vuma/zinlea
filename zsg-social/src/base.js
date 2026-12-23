// Shared brand styles and helpers for every ZSG social image.
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const A = 'file://' + path.join(ROOT, 'assets');
// Embedded so CSS masks work from local files (Chromium blocks file:// masks).
const WM = 'data:image/png;base64,' + require('fs').readFileSync(path.join(ROOT, 'assets/brand/wordmark-white.png')).toString('base64');
const OUT = path.join(ROOT);

const C = {
  navy: '#141b2d',
  navy2: '#1c2540',
  cream: '#f4f2ee',
  gold: '#b08d57',
  muted: '#7a7f8c',
};

const css = `
@font-face{font-family:Newsreader;src:url(${A}/fonts/Newsreader.woff2) format('woff2');font-weight:200 800;font-style:normal}
@font-face{font-family:Newsreader;src:url(${A}/fonts/Newsreader-Italic.woff2) format('woff2');font-weight:200 800;font-style:italic}
@font-face{font-family:'Albert Sans';src:url(${A}/fonts/AlbertSans.woff2) format('woff2');font-weight:100 900;font-style:normal}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fff}
body{font-family:'Albert Sans',sans-serif;color:${C.navy};-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}
.serif{font-family:Newsreader,serif;font-weight:300;letter-spacing:-.012em;font-optical-sizing:auto}
.it{font-style:italic;font-weight:200}
.k{font-family:'Albert Sans';font-weight:500;text-transform:uppercase;letter-spacing:.22em;color:${C.gold}}
.c{position:relative;overflow:hidden}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.wm{aspect-ratio:1400/68;-webkit-mask:url(${WM}) left center/contain no-repeat;mask:url(${WM}) left center/contain no-repeat;background:#fff}
.navy{background:${C.navy};color:#fff}
.navy2{background:${C.navy2};color:#fff}
.cream{background:${C.cream};color:${C.navy}}
.rule{width:72px;height:2px;background:${C.gold}}
`;

const wm = (w, color = '#fff', extra = '') =>
  `<div class="wm" style="width:${w}px;background:${color};${extra}"></div>`;

const page = (w, h, body, extraCss = '') => `<!DOCTYPE html><html><head><meta charset="utf-8">
<style>${css}
body{width:${w}px;height:${h}px;overflow:hidden}
${extraCss}</style></head><body>${body}</body></html>`;

module.exports = { ROOT, A, WM, OUT, C, css, wm, page };
