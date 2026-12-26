/* Whole-page captures for the Contra "page" board, plus where each section starts.
   Serve the repo first, then: node tools/contra/pages.js <outdir> <slug...> */
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [, , out, ...slugs] = process.argv; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  for (const s of slugs) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    await p.goto('http://localhost:8765/web-design/live/' + s, { waitUntil: 'load' });
    await p.addStyleTag({ content: 'footer{display:none!important}' });
    const H = await p.evaluate(async () => { document.documentElement.style.scrollBehavior = 'auto'; const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 450) { scrollTo(0, y); await new Promise(r => setTimeout(r, 250)); } scrollTo(0, 0); await new Promise(r => setTimeout(r, 1200)); return document.documentElement.scrollHeight; });
    const cuts = await p.evaluate(() => [...(document.querySelector('main') || document.body).children].map(e => Math.round(e.getBoundingClientRect().top + scrollY)));
    await p.screenshot({ path: `${out}/${s}.jpg`, type: 'jpeg', quality: 94, fullPage: true });
    fs.writeFileSync(`${out}/${s}.json`, JSON.stringify({ H, cuts })); await p.close(); console.log(s, H);
  }
  await b.close();
})();
