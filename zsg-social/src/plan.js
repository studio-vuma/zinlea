// Renders plan.html to plan.png (1600px wide, full height).
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const root = path.resolve(__dirname, '..');
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 })).newPage();
  await p.goto('file://' + path.join(root, 'plan.html'), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(root, 'plan.png'), fullPage: true });
  await b.close();
  console.log('rendered plan.png');
})();
