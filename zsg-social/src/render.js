// Renders a list of {file, w, h, html} jobs to PNG with Playwright (Chromium).
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium } = require('playwright');

async function render(jobs) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'zsg-'));
  const browser = await chromium.launch();
  try {
    for (const j of jobs) {
      const ctx = await browser.newContext({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
      const p = await ctx.newPage();
      const htmlFile = path.join(tmp, path.basename(j.file).replace(/\.png$/, '.html'));
      fs.writeFileSync(htmlFile, j.html);
      await p.goto('file://' + htmlFile, { waitUntil: 'load' });
      await p.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
      });
      await p.waitForTimeout(80);
      fs.mkdirSync(path.dirname(j.file), { recursive: true });
      const fullPage = !!j.fullPage;
      await p.screenshot({ path: j.file, fullPage, clip: fullPage ? undefined : { x: 0, y: 0, width: j.w, height: j.h } });
      if (j.saveHtml) fs.writeFileSync(j.saveHtml, j.html);
      await ctx.close();
      console.log('rendered', path.relative(process.cwd(), j.file));
    }
  } finally {
    await browser.close();
  }
}

module.exports = { render };
