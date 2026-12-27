/* Records the web design case studies from the embedded copies in web-design/live/.
   Serve the repo first (python3 tools/serve.py), then:
     node tools/web-design/capture.js film <outdir> [slug...]     hero, then the main interaction
     node tools/web-design/capture.js detail <outdir> [slug...]   a second interaction
     node tools/web-design/capture.js stills <outdir> [slug...]   five sections and two phone screens
   Films are drawn one frame at a time on a stopped clock, CSS transitions included, so they are smooth
   however slow the machine is. tools/web-design/encode.py turns the frames into mp4 and webp. */
const { chromium } = require('playwright'); const fs = require('fs');
const FPS = 30, BASE = 'http://localhost:8765/web-design/live/';
// steps: ['wait', sec] ['to', selector|[x,y], sec, nth] ['click'] ['drag', rangeSelector, value, sec] ['scroll', selector, sec, align] ['go', [x,y] as a share of selector's box, sec, selector]
const C = {
  honeywren: { film: [['go', [.3, .35], .1, '.hero'], ['go', [.72, .4], 1.8, '.hero'], ['scroll', '.mech', 1.1], ['to', '.mech button', .7, 0], ['click'], ['wait', 1.2], ['to', '.mech button', .6, 1], ['click'], ['wait', 1.3], ['to', '.mech button', .6, 2], ['click'], ['wait', 2.2]],
    detail: { at: '.meal', steps: [['drag', '#ml', 18, 1.8], ['drag', '#ml', 8, 2.2], ['drag', '#ml', 13, 1.4], ['wait', .5]] },
    stills: ['.hero', '.mech', '.meal', '.five', '.end'] },
  saylark: { film: [['wait', 3.4], ['scroll', '.pit', 1.2], ['to', '.pit button', .6, 0], ['click'], ['wait', 1.3], ['to', '.pit button', .5, 1], ['click'], ['wait', 2]],
    detail: { at: '.dev', steps: [['to', '.dev button', .6, 1], ['click'], ['wait', 1.5], ['to', '.dev button', .6, 2], ['click'], ['wait', 1.5], ['to', '.dev button', .7, 0], ['click'], ['wait', 1.2]] },
    stills: ['.hero', '.two', '.dev', '.pit', '.st'] },
  fieldtally: { film: [['wait', 1.6], ['to', '.hero button[aria-pressed]', .7, 1], ['click'], ['wait', 2.5], ['to', '.hero button[aria-pressed]', .6, 2], ['click'], ['wait', 2.6]],
    detail: { at: '.clip', steps: [['wait', .4], ['to', '#ck button', .6, 0], ['click'], ['wait', 1.3], ['to', '#ck button', .6, 1], ['click'], ['wait', 1.3], ['to', '#ck button', .7, 3], ['click'], ['wait', 1.6]] },
    stills: ['.hero', '.big', '.clip', '.how', '.tm'] },
  noonpetal: { film: [['wait', .7], ['scroll', '.day', 1.1], ['drag', '#t', 7.6, 3.2], ['wait', .4], ['to', '.day button', .6, 1], ['click'], ['wait', .4], ['drag', '#t', 1.5, 1.8], ['wait', .4]],
    detail: { at: '.sp', steps: [['to', '.sp button', .5, 0], ['click'], ['wait', 1.2], ['to', '.sp button', .5, 1], ['click'], ['wait', 1.2], ['to', '.sp button', .5, 2], ['click'], ['wait', 1.6]] },
    stills: ['.hero', '.day', '.ed', '.sp', '.lay'] },
  ohmroad: { film: [['wait', 1.6], ['scroll', '.route', 1.2], ['to', '.route button', .6, 0], ['click'], ['wait', 1.8], ['to', '.route button', .5, 1], ['click'], ['wait', 2.6]],
    detail: { at: '.fleet', steps: [['go', [.2, .5], .5, '#gt'], ['down'], ['go', [.9, .55], 3.8, '#gt'], ['go', [.45, .5], 2, '#gt'], ['up'], ['wait', .4]] },
    stills: ['.hero', '.route', '.fleet', '.host', '.app'] },
  monsure: { film: [['wait', .8], ['drag', '#r', 96, 2.6], ['wait', 2.2], ['drag', '#r', 30, 1.6], ['wait', .8]],
    detail: { at: '.pin', steps: [['go', [.3, .35], .5, '#mp'], ['go', [.75, .6], 1.5, '#mp'], ['to', '.pin button', .7, 1], ['click'], ['wait', .7], ['go', [.45, .5], .8, '#mp'], ['to', '.pin button', .7, 2], ['click'], ['wait', 1.2]] },
    stills: ['.hero', '.say', '.who', '.pin', '.pl'] },
  reelstead: { film: [['wait', 2.4], ['scroll', '.ap', 1.2], ['to', '.p2', .6, 0], ['click'], ['wait', .9], ['to', '.p3', .5, 0], ['click'], ['wait', .9], ['to', '#ok', .7, 0], ['click'], ['wait', 1.8]],
    detail: { at: '.trk', steps: [['go', [.2, .7], .4, '#ch'], ['go', [.55, .6], 1.8, '#ch'], ['go', [.88, .7], 1.8, '#ch'], ['go', [.55, .6], 1, '#ch'], ['wait', .6]] },
    stills: ['.hero', '.mess', '.ap', '.pub', '.trk'] },
  emberstow: { film: [['wait', 3.2], ['scroll', '.shift', 1.2], ['to', '.shift button', .6, 0], ['click'], ['wait', 1.6], ['to', '.shift button', .5, 1], ['click'], ['wait', 2.4]],
    detail: { at: '.save', steps: [['drag', '#f', 220, 2.2], ['wait', .5], ['drag', '#f', 20, 2], ['drag', '#f', 90, 1.2], ['wait', .4]] },
    stills: ['.hero', '.shift', '.fit', '.save', '.end'] },
  secondburn: { film: [['wait', 2], ['scroll', '.life', 1.3], ['to', '#pl', .6, 0], ['click'], ['wait', .8], ['click'], ['wait', .8], ['click'], ['wait', 1], ['to', '#mn', .4, 0], ['click'], ['wait', .6], ['click'], ['wait', .9]],
    detail: { at: '.jobs', steps: [['wait', .4], ['to', '.jobs button', .6, 1], ['click'], ['wait', 1.3], ['to', '.jobs button', .5, 2], ['click'], ['wait', 1.3], ['to', '.jobs button', .5, 3], ['click'], ['wait', 1.4]] },
    stills: ['.hero', '.life', '.jobs', '.port', '.end'] },
  forecell: { film: [['go', [.8, .55], .1, '#tissue'], ['go', [.35, .4], 2, '#tissue'], ['go', [.55, .75], 1.6, '#tissue'], ['go', [.75, .35], 1.8, '#tissue'], ['go', [.45, .55], 1.6, '#tissue'], ['wait', .4]],
    detail: { at: '#dots', steps: [['wait', .8], ['to', '.ev .study', .6, 1], ['click'], ['wait', 1.5], ['to', '.ev .study', .5, 2], ['click'], ['wait', 1.5], ['to', '.ev .study', .6, 0], ['click'], ['wait', 1.2]] },
    stills: ['.hero', '.old', '#engine', '.ev', '#use'] },
  vatmere: { film: [['pre', 2.5], ['go', [.06, .8], .1, '.hero'], ['go', [.94, .8], 2.8, '.hero'], ['scroll', '.s', 1.2], ['to', '.chip', .6, 0], ['click'], ['wait', .5], ['to', '.chip', .5, 2], ['click'], ['wait', .5], ['to', '.chip', .5, 5], ['click'], ['wait', 1.4]],
    detail: { at: '.uses', steps: [['pre', 2], ['wait', .3], ['to', '.uses button', .5, 1], ['click'], ['wait', 1.2], ['to', '.uses button', .5, 2], ['click'], ['wait', 1.2], ['to', '.uses button', .5, 3], ['click'], ['wait', 1.4]] },
    stills: ['.hero', '.s', '.uses', '.story', '.end'] },
  hearthrack: { film: [['wait', 1.2], ['to', '#add', .6, 0], ['click'], ['wait', 1.2], ['click'], ['wait', 1.2], ['scroll', '.ins', 1.2], ['to', '.ins button', .5, 1], ['click'], ['wait', 1.1], ['to', '.ins button', .4, 2], ['click'], ['wait', 1.1], ['to', '.ins button', .4, 3], ['click'], ['wait', 1.2]],
    detail: { at: '.gpu', steps: [['go', [.2, .5], .3, '#card'], ['go', [.8, .5], 2.4, '#card'], ['scroll', '.hun', 1.2], ['wait', 2.6]] },
    stills: ['.hero', '.say', '.ins', '.gpu', '.hun'] },
  ownrow: { film: [['wait', .7], ['scroll', '#model', 1.1], ['drag', '#rs', 5, 2], ['drag', '#pm', 18, 2], ['drag', '#pm', 7, 1.4], ['drag', '#po', 14, 1.3], ['wait', .7]],
    detail: { at: '.safe', steps: [['drag', '#va', 3.5, 1.8], ['drag', '#va', 18.5, 3], ['drag', '#va', 8, 1.6], ['wait', .4]] },
    stills: ['.two', '.safe', '.team', '.move'], top: true },
  scrapsight: { film: [['wait', 3.2], ['scroll', '.insp', 1.4], ['go', [.5, .4], .7, '#svg'], ['click'], ['wait', 1], ['go', [.2, .62], .7, '#svg'], ['click'], ['wait', 1], ['go', [.75, .14], .8, '#svg'], ['click'], ['wait', 1], ['go', [.8, .73], .7, '#svg'], ['click'], ['wait', 1.1]],
    detail: { at: '.scrolly', path: 'scrapsight/how-it-works', steps: [['wait', .5], ['pan', '.scrolly', 7], ['wait', 1.2]] },
    stills: ['.hero', '.waste', '.insp', '.why', '.pilot'] },
  wayfetch: { film: [['to', '#again', .5, 0], ['click'], ['wait', 8.8]],
    detail: { at: '.bench', steps: [['wait', .8], ['to', '.bench [role=tab]', .6, 1], ['click'], ['wait', 1.5], ['to', '.bench [role=tab]', .5, 2], ['click'], ['wait', 1.8]] },
    stills: ['.hero', '.st', '.err', '.bench', '.stack'] },
};
const ease = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
const place = (p, sel, align) => p.evaluate(([s, a]) => { const e = document.querySelector(s), r = e.getBoundingClientRect(), y = r.top + scrollY, h = innerHeight; return Math.max(0, a === 'top' || r.height > h * .92 ? y - (a ? 0 : 24) : y - (h - r.height) / 2); }, [sel, align]);
const settle = async p => { await p.addStyleTag({ content: 'footer{display:none!important}' }); /* company contact details */ await p.evaluate(async () => { document.documentElement.style.scrollBehavior = 'auto'; const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } scrollTo(0, 0); await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); await document.fonts.ready; }); await p.waitForTimeout(500); };

async function record(b, slug, mode, out) {
  const conf = C[slug], d = mode === 'detail' ? conf.detail : null, steps = d ? d.steps : conf.film, dir = `${out}/${slug}-${mode}`;
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto(BASE + (d && d.path || slug), { waitUntil: 'load' }); await settle(p);
  if (d) { const y = await place(p, d.at); await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(700); }
  await p.evaluate(() => { const c = document.createElement('div'); c.id = '__c'; c.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;pointer-events:none'; c.innerHTML = '<svg viewBox="0 0 24 24" width="28" style="display:block"><path d="M4 2l15 11-6.6 1.1L16 21l-3 1.4-3.500-7L5 19z" fill="#111" stroke="#fff" stroke-width="1.6"/></svg>'; document.body.append(c); });
  await p.clock.install(); await p.clock.pauseAt(Date.now() + 1000);
  let x = 900, y = 640, f = 0;
  const frame = async skip => {
    await p.mouse.move(x, y);
    await p.clock.runFor(1000 / FPS);
    await p.evaluate(([x, y, dt]) => { document.getElementById('__c').style.transform = `translate(${x - 4}px,${y - 2}px)`;
      for (const a of document.getAnimations()) { if (a.__t === undefined) { a.pause(); a.__t = 0; } a.__t += dt; const e = a.effect.getComputedTiming().endTime; if (a.__t >= e) a.finish(); else a.currentTime = a.__t; } }, [x, y, 1000 / FPS]);
    if (!skip) await p.screenshot({ path: `${dir}/${String(f++).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 93 });
  };
  const glide = async (tx, ty, sec) => { const x0 = x, y0 = y, n = Math.max(1, Math.round(sec * FPS)); for (let i = 1; i <= n; i++) { const u = ease(i / n); x = x0 + (tx - x0) * u; y = y0 + (ty - y0) * u; await frame(); } };
  const box = (s, n = 0) => p.locator(s).nth(n).boundingBox();
  for (const [k, a, b1, c1] of steps) {
    if (k === 'wait') for (let i = 0; i < a * FPS; i++) await frame();
    if (k === 'pre') for (let i = 0; i < a * FPS; i++) await frame(true); // run the entrance without filming it
    if (k === 'down') await p.mouse.down();
    if (k === 'up') await p.mouse.up();
    if (k === 'to') { const r = await box(a, c1 || 0); await glide(r.x + Math.min(r.width / 2, 200), r.y + Math.min(r.height / 2, 40), b1); }
    if (k === 'go') { const r = await box(c1); await glide(r.x + r.width * a[0], r.y + r.height * a[1], b1); }
    if (k === 'click') { await p.mouse.down(); await p.mouse.up(); await frame(); }
    if (k === 'scroll') { const y0 = await p.evaluate(() => scrollY), y1 = await place(p, a, c1), n = Math.round(b1 * FPS); for (let i = 1; i <= n; i++) { await p.evaluate(y => scrollTo(0, y), y0 + (y1 - y0) * ease(i / n)); await frame(); } }
    if (k === 'pan') { const [y0, y1] = await p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return [scrollY, scrollY + r.bottom - innerHeight]; }, a), n = b1 * FPS; for (let i = 1; i <= n; i++) { await p.evaluate(y => scrollTo(0, y), y0 + (y1 - y0) * i / n); await frame(); } }
    if (k === 'drag') { // drive the input itself, so the thumb and the cursor agree
      const at = v => p.evaluate(([s, v]) => { const e = document.querySelector(s), r = e.getBoundingClientRect(), q = v === null ? +e.value : v; return [r.x + 9 + (r.width - 18) * (q - e.min) / (e.max - e.min), r.y + r.height / 2, +e.value]; }, [a, v]);
      await p.evaluate(s => document.querySelector(s).dispatchEvent(new Event('pointerdown')), a); // stops any self-playing demo
      const [sx, sy, v0] = await at(null); await glide(sx, sy, .45); const n = Math.round(c1 * FPS);
      for (let i = 1; i <= n; i++) { const v = v0 + (b1 - v0) * ease(i / n); await p.evaluate(([s, v]) => { const e = document.querySelector(s); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [a, v]); [x, y] = await at(v); await frame(); } }
  }
  await p.close(); console.log(slug, mode, f, 'frames');
}

async function stills(b, slug, out) {
  const conf = C[slug], p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.25 });
  await p.goto(BASE + slug, { waitUntil: 'load' }); await settle(p); let i = 1;
  const list = conf.top ? [null, ...conf.stills] : conf.stills;
  for (const s of list) { const y = s && s !== '.hero' ? await place(p, s) : 0; await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(1300); await p.screenshot({ path: `${out}/${slug}-${i++}.png` }); }
  await p.close();
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(BASE + slug, { waitUntil: 'load' }); await settle(m); i = 1;
  for (const s of [list[0], list[2], list[3]]) { const y = s && s !== '.hero' ? await m.evaluate(s => document.querySelector(s).getBoundingClientRect().top + scrollY - 8, s) : 0; await m.evaluate(y => scrollTo(0, y), y); await m.waitForTimeout(1000); await m.screenshot({ path: `${out}/${slug}-m${i++}.png` }); }
  await m.close(); console.log(slug, 'stills');
}

(async () => {
  const [, , mode, out, ...q] = process.argv; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), jobs = q.length ? q : Object.keys(C);
  for (const s of jobs) await (mode === 'stills' ? stills(b, s, out) : record(b, s, mode, out)).catch(e => console.log(s, 'ERR', e.message.split('\n')[0]));
  await b.close();
})();
