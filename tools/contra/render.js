/* node tools/contra/render.js <html dir> <png dir> [filter]     draws every board at 2400 x 1800, a few at a time */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const [, , src, out, f = ''] = process.argv; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), q = fs.readdirSync(src).filter(x => x.includes(f)).sort();
  await Promise.all([1, 2, 3].map(async () => {
    const p = await b.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: 1.5 });
    for (let x; x = q.shift();) {
      await p.goto('file://' + path.resolve(src, x)); await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode())); });
      const over = await p.evaluate(() => { const r = []; const h = document.querySelector('.head'); if (h) for (const k of h.children) { const q = k.getBoundingClientRect(); if (q.top < 20 || q.bottom > 204 || q.right > 1537 || k.scrollWidth > k.clientWidth + 2) r.push(k.tagName); }
        const i = document.querySelector('.idea'); if (i && i.querySelector('h2').getBoundingClientRect().bottom > i.querySelector('div').getBoundingClientRect().top - 40) r.push('idea'); const t = document.querySelector('.type h2'); if (t && t.getBoundingClientRect().bottom > 580) r.push('type'); const n = document.querySelector('.notes'); if (n && n.getBoundingClientRect().bottom > 840) r.push('notes'); return r; });
      await p.screenshot({ path: `${out}/${x.replace('.html', '.png')}` }); if (over.length) console.log(x, 'OVERFLOW', over.join());
    }
  }));
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
