// The B + C visual system: Currents (generative gold line fields) and Monograph (foil, numerals, editorial type).
const { C } = require('./base');

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
let uid = 0;

// paper grain (for cream and foil) and light grain (for navy)
const grain = (op = 0.10) => { const id = 'g' + (uid++); return `<svg style="position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:multiply;opacity:${op};pointer-events:none"><filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .25  0 0 0 0 .2  0 0 0 1.6 -.35"/></filter><rect width="100%" height="100%" filter="url(#${id})"/></svg>`; };
const grainLight = (op = 0.08) => { const id = 'g' + (uid++); return `<svg style="position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:screen;opacity:${op};pointer-events:none"><filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .9  0 0 0 0 .75  0 0 0 1.4 -.3"/></filter><rect width="100%" height="100%" filter="url(#${id})"/></svg>`; };

// brushed gold foil; angle varies per card so no two look identical
const foil = (a = 118) => `linear-gradient(${a}deg,#7d5f33 0%,#c9a86f 18%,#efdcb0 30%,#b08d57 44%,#8a6a3c 58%,#d8bd88 72%,#f3e4c0 82%,#a07c48 100%)`;
const foilText = (a = 118) => `background:${foil(a)};-webkit-background-clip:text;background-clip:text;color:transparent`;

// a field of flowing lines (the Currents motif)
const flow = ({ w = 1080, h = 1350, n = 70, y0 = 200, gap = 9, amp = 120, color = C.gold, op = .55, sw = 1.2, s = 1, period = 1 }) => {
  seed = 11 * s + 3;
  const ph = [rnd() * 6, rnd() * 6, rnd() * 6];
  let out = '';
  for (let i = 0; i < n; i++) {
    const t = i / n;
    let d = '';
    for (let x = -60; x <= w + 60; x += 12) {
      const X = x / period;
      const y = y0 + i * gap * (0.55 + 0.9 * Math.sin(X / 520 + ph[2]) ** 2)
        + amp * Math.sin(X / 260 + ph[0] + t * 1.4)
        + amp * .45 * Math.sin(X / 113 + ph[1] - t * 2.2) * (0.3 + t);
      d += (x === -60 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    out += `<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" opacity="${(op * (0.35 + 0.65 * Math.sin(Math.PI * t))).toFixed(3)}"/>`;
  }
  return `<svg width="${w}" height="${h}" style="position:absolute;left:0;top:0">${out}</svg>`;
};

// the river: one strand of lines with the five stages along it
const STAGES = ['Identify', 'Position', 'Validate', 'Connect', 'Realise Value'];
const river = ({ w = 1080, h = 1350, base = 1140, slope = .5, active = -1, labels = true, lines = 34, color = C.navy, amp = 1 } = {}) => {
  let out = '';
  const pts = (x) => base - x * slope + amp * (90 * Math.sin(x / 190) + 40 * Math.sin(x / 71));
  for (let i = 0; i < lines; i++) {
    const off = (i - lines / 2) * (3.2 + 2.4 * Math.abs(Math.sin(i))) * (amp < 1 ? .7 : 1);
    let d = '';
    for (let x = -40; x <= w + 40; x += 10) {
      const spread = 0.6 + 0.8 * Math.sin(x / 300 + 1.2) ** 2;
      d += (x === -40 ? 'M' : 'L') + x + ' ' + (pts(x) + off * spread).toFixed(1);
    }
    out += `<path d="${d}" fill="none" stroke="${color}" stroke-width="1" opacity="${(0.15 + 0.55 * (1 - Math.abs(i - lines / 2) / (lines / 2))).toFixed(2)}"/>`;
  }
  STAGES.forEach((s, i) => {
    const x = 150 + i * 190, y = pts(x);
    const on = active === -1 ? i === 4 : i === active;
    out += `<circle cx="${x}" cy="${y}" r="${on ? 11 : 8}" fill="${on ? C.gold : C.cream}" stroke="${C.gold}" stroke-width="2"/>`;
    if (labels) out += `<text x="${x}" y="${y - (i % 2 ? -56 : 36)}" text-anchor="middle" font-family="Newsreader" font-weight="300" font-size="34" fill="${C.navy}">${s}</text>`;
  });
  return `<svg width="${w}" height="${h}" style="position:absolute;left:0;top:0">${out}</svg>`;
};

// a giant outlined numeral that bleeds off the edge
const outline = (txt, { size = 700, color = C.gold, sw = 2, style = '' } = {}) =>
  `<div class="serif" style="position:absolute;font-size:${size}px;font-weight:200;line-height:1;color:transparent;-webkit-text-stroke:${sw}px ${color};letter-spacing:-.05em;white-space:nowrap;${style}">${txt}</div>`;

module.exports = { grain, grainLight, foil, foilText, flow, river, outline, STAGES };
