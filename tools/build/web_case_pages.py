"""/web-design/<slug>: fifteen case studies, one page each, from the words and colours in web_cases.py.

Every page tells the same six-part story (overview, context, problem, approach, execution, outcome) in the project's own
typeface and palette. The working site is embedded from web-design/live/ and only loads when the reader opens it.
Pictures and films: assets/web-design/cases/<slug>/, made by tools/web-design/capture.js and encode.py.
"""
import gzip, re
from common import *
from optimize import crumbs, ld, ORG_ID
from web_cases import CASES, CASE, WHEEL, INDUSTRIES

IND = dict(INDUSTRIES)
STOP = '<button class="wd-stop" type="button" data-stop aria-pressed="false"><svg viewBox="0 0 16 16" aria-hidden="true"><rect class="i-pause" x="3.5" y="3" width="3" height="10" rx="1"/><rect class="i-pause" x="9.5" y="3" width="3" height="10" rx="1"/><path class="i-play" d="M4.5 2.8v10.4L13 8z"/></svg><span>Pause motion</span></button>'


def curly(html):
    """Typographic apostrophes in running text; font names in style attributes keep their straight quotes."""
    return re.sub(r"(?<=[A-Za-z])'(?=[a-z])|(?<=s)'(?= [a-z])", "’", html)


def media(slug, name, depth=0):
    f = f"assets/web-design/cases/{slug}/{name}"
    return "../" * depth + f + (f"?v={ver(f)}" if name.endswith(".mp4") else "")


def theme(c):
    n, file, w = c["font"]
    return (f'--f:{c["f"]};--ft:{c["ft"]};--p:{c["p"]};--pt:{c["pt"]};--d:{c["d"]};--dt:{c["dt"]};--a:{c["a"]};'
            f"--hf:'L1 {n}',var(--font-sans, sans-serif);--hw:{w};--hs:{c.get('stretch', 100)}%")


def faces(cases, depth=0):
    """@font-face rules for the projects' own typefaces. A browser only downloads the ones a page really uses."""
    out = {}
    for c in cases:
        n, file, w = c["font"]
        rng = "400" if "serif-latin-400" in file else "300 800"
        st = "font-stretch:62% 125%;" if "wdth" in file else ""
        out[n] = f"@font-face{{font-family:'L1 {n}';src:url({'../' * depth}assets/web-design/live/fonts/{file}.woff2) format('woff2');font-weight:{rng};{st}font-display:swap}}"
    return "<style>" + "".join(out.values()) + "</style>"


def film(c, kind, label, depth=0, cls=""):
    return (f'<video {cls}muted loop playsinline preload="none" width="1280" height="800" poster="{media(c["slug"], kind + ".webp", depth)}" '
            f'data-film="{media(c["slug"], kind + ".mp4", depth)}" aria-label="{label}"></video>')


def bar(depth=0, case=False):
    p, top = "../" * depth, ("../web-design.html" if case else "")
    links = [("Work", f"{top}#work"), ("What you get", f"{top}#included"), ("Process", f"{top}#process"), ("Questions", f"{top}#questions")]
    return f'''<header class="topbar wd-bar"><div class="topbar-in">
  <div class="wd-brand"><a class="logo" href="{p}index.html" aria-label="Layer One, home">{LOGO}<span>LAYER ONE</span></a><a class="wd-svc" href="{top or "#main"}">Web design</a></div>
  <nav class="topnav" aria-label="Web design">{"".join(f'<a href="{h}">{t}</a>' for t, h in links)}</nav>
  <button class="pill menu-btn" type="button" aria-expanded="false">Menu</button>
  <a class="pill book" href="{CAL}" target="_blank" rel="noopener">Book a call</a>
</div></header>
'''


def foot(depth=0):
    p = "../" * depth
    return f'''<footer class="wd-foot"><p>Layer One, Bangalore, India. Working with companies worldwide.</p>
  <ul><li><a href="{p}web-design.html">Web design</a></li><li><a href="{p}index.html">Design systems</a></li><li><a href="{p}studio.html">Studio</a></li><li><a href="{LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a></li><li><a href="{X}" target="_blank" rel="noopener">X</a></li></ul></footer>'''


def files(depth=0):
    p = "../" * depth
    return (f'<link rel="stylesheet" href="{p}assets/web-design.css?v={ver("assets/web-design.css")}">',
            f'<script src="{p}assets/web-design.js?v={ver("assets/web-design.js")}" defer></script>\n</body>')


def code_kb(slug):
    """Compressed size of the concept's own HTML, CSS and JavaScript for its first page, measured from the embedded copy."""
    d = os.path.join(OUT, "web-design/live", slug)
    return round(sum(len(gzip.compress(open(os.path.join(d, f), "rb").read(), 9)) for f in ("index.html", "site.css", "site.js") if os.path.exists(os.path.join(d, f))) / 1024)


def page(c):
    s, nm, idea = c["slug"], c["name"], c["idea"]
    nxt = CASE[WHEEL[(WHEEL.index(s) + 1) % len(WHEEL)]]
    n_pages = "One page" if c["pages"] == 1 else f'{["", "", "Two", "Three", "Four", "Five"][c["pages"]]} pages'
    who = "".join(f"<li><h3>{a}</h3><p>{b}</p></li>" for a, b in c["who"])
    chose = "".join(f'<li data-in><p class="wc-yes">{a}</p><p class="wc-no"><span class="sr">instead of </span><s>{b}</s></p><p class="wc-why">{w}</p></li>' for a, b, w in c["chose"])
    im = lambda k, alt, sizes, extra="": f'<img src="{media(s, f"{k}.webp", 1)}" alt="{alt}" width="1800" height="1125" sizes="{sizes}" loading="lazy"{extra}>'
    sheets = "".join(f'<div class="wc-sheet" data-sheet>{im(i, f"{nm} site: {t[0].lower() + t[1:]}", "(max-width: 900px) 92vw, 60vw")}<p><b>{t}</b> {d}</p></div>' for i, (t, d) in enumerate(c["parts"], 1))
    notes = "".join(f'<li data-note><button type="button">{t}</button><p>{d}</p></li>' for t, d in c["parts"])
    pal = "".join(f'<li style="background:{h};color:{"#fff" if int(h[1:3], 16) * .3 + int(h[3:5], 16) * .59 + int(h[5:7], 16) * .11 < 140 else "#0b0d12"}"><code>{h}</code></li>' for h in c["pal"])
    made = "".join(f"<li>{m}</li>" for m in c["made"])
    phones = "".join(f'<img src="{media(s, f"m{i}.webp", 1)}" alt="{nm} on a phone, screen {i}" width="780" height="1688" sizes="(max-width: 760px) 60vw, 320px" loading="lazy" data-in>' for i in (1, 2, 3))
    chaps = "".join(f'<li><a href="#{i}">{t}</a></li>' for i, t in (("overview", "Overview"), ("context", "Context"), ("problem", "Problem"), ("approach", "Approach"), ("execution", "Execution"), ("outcome", "Outcome")))
    body = f'''<main id="main" class="wc" style="{theme(c)}">
<section class="wc-hero">
  <div class="wc-in">
    <p class="wc-kick"><b>{nm}</b><span>{c["field"]}</span><span class="wd-badge">Concept</span></p>
    <h1>{idea}</h1>
    <p class="wc-lede">{c["line"]}</p>
    <div class="wc-stage"><div class="wc-screen" data-tilt data-screen>{film(c, "film", f"Recording of the {nm} site: {c['filmt'][0].lower() + c['filmt'][1:]}", 1)}</div></div>
    <div class="wc-under"><a class="pill pill--lg wc-btn" href="#try">Use the site yourself {ARROW}</a>{STOP}</div>
  </div>
</section>
<nav class="wc-chap" aria-label="Chapters" data-chap><div class="wc-in"><ul>{chaps}</ul></div></nav>

<section class="wc-sec wc-paper" id="overview"><div class="wc-in wc-over">
  <h2 class="wc-lab">Project overview</h2>
  <p class="wc-big" data-in>{c["over"]}</p>
  <dl><div><dt>Industry</dt><dd>{IND[c["ind"]]}</dd></div><div><dt>Company based in</dt><dd>{c["place"]}</dd></div><div><dt>What we did</dt><dd>Strategy, copy, design, motion and build</dd></div><div><dt>Size</dt><dd>{n_pages}, desktop and phone</dd></div></dl>
</div></section>

<section class="wc-sec wc-paper wc-tight" id="context"><div class="wc-in">
  <div class="wc-split"><h2 class="wc-lab">Industry and context</h2><p class="wc-mid" data-in>{c["ctx"]}</p></div>
  <ul class="wc-who" data-in>{who}</ul>
</div></section>

<section class="wc-sec wc-dark" id="problem"><div class="wc-in">
  <h2 class="wc-lab">The problem</h2>
  <p class="wc-huge" data-in>{c["prob"]}</p>
  <p class="wc-mid wc-right" data-in>{c["probt"]}</p>
</div></section>

<section class="wc-sec wc-own" id="approach"><div class="wc-in">
  <h2 class="wc-lab">Our approach</h2>
  <p class="wc-huge" data-in>{c["appr"]}</p>
  <p class="wc-mid wc-right" data-in>{c["apprt"]}</p>
  <h3 class="wc-sub">Three decisions that shaped it</h3>
  <ol class="wc-chose">{chose}</ol>
</div></section>

<section class="wc-sec wc-paper" id="execution"><div class="wc-in">
  <h2 class="wc-lab">The execution</h2>
  <div class="wc-try" id="try">
    <div class="wc-split"><h3 class="wc-h3" data-in>{c["filmt"]}</h3><p class="wc-mid" data-in>{c["film"]}</p></div>
    <div class="wc-live" data-live="/web-design/live/{s}" data-title="The working {nm} concept site">
      <picture><source media="(max-width: 899px)" srcset="{media(s, "m1.webp", 1)}">{im(1, f"The {nm} concept site, opening screen", "(max-width: 1360px) 96vw, 1312px")}</picture>
      <div class="wc-play"><button class="pill pill--lg" type="button" data-live-open>Load the working site {ARROW}</button><p>It runs right here. Scroll it, click it, drag things.</p></div>
      <div class="wc-slot" data-live-slot></div>
    </div>
    <div class="wc-livebar"><a href="/web-design/live/{s}" target="_blank" rel="noopener">Open it full screen</a><button type="button" data-live-close hidden>Close the site</button></div>
  </div>
</div></section>

<section class="wc-layers wc-dark" data-layers aria-label="The page, layer by layer"><div class="wc-pin"><div class="wc-in">
  <div class="wc-notes"><h3 class="wc-h3">The page, layer by layer</h3><ol>{notes}</ol></div>
  <div class="wc-sheets">{sheets}</div>
</div></div></section>

<section class="wc-sec wc-paper"><div class="wc-in">
  <div class="wc-detail"><div class="wc-frame" data-in>{film(c, "detail", f"Recording: {c['dett'][0].lower() + c['dett'][1:]}", 1)}</div>
  <div><h3 class="wc-h3" data-in>{c["dett"]}</h3><p class="wc-mid" data-in>{c["det"]}</p></div></div>
  <div class="wc-craft">
    <div class="wc-type" data-in><p class="wc-glyph" aria-hidden="true">Aa</p><div><h3>{c["font"][0]}</h3><p>{c["type"]}</p></div></div>
    <div class="wc-col" data-in><ul class="wc-pal">{pal}</ul><div><h3>Colour</h3><p>{c["colour"]}</p></div></div>
  </div>
</div></section>

<section class="wc-sec wc-own wc-phones"><div class="wc-in">
  <div><h3 class="wc-h3" data-in>Designed again for the phone</h3><p class="wc-mid" data-in>The order, the words and the controls stay the same. The layout is worked out again for a tall screen.</p></div>
  <div class="wc-phone-row">{phones}</div>
</div></section>

<section class="wc-sec wc-dark" id="outcome"><div class="wc-in">
  <h2 class="wc-lab">The outcome</h2>
  <p class="wc-huge wc-huge--s" data-in>{c["now"]}</p>
  <div class="wc-out">
    <div data-in><h3>What we made</h3><ul>{made}</ul></div>
    <div data-in><h3>How it's built</h3><p>{c.get("built", "By hand, with no template or framework.")} The code for the first page is {code_kb(s)} KB compressed. The main controls work with a keyboard, and motion switches off for people who ask their device for less.</p></div>
    <div data-in><h3>What we'd test next</h3><p>{c["test"]}</p></div>
  </div>
  <p class="wc-note">This is a concept. We designed and built it on our own initiative, so {nm} isn't a client and there are no traffic or sales figures to report. Company facts come from its public material. Its name, photos and products belong to {nm} or their owners.</p>
</div></section>

<a class="wc-next" href="{nxt["slug"]}.html" data-morph data-morph-box style="{theme(nxt)}"><div class="wc-in">
  <div><p>Next: {nxt["name"]}</p><strong>{nxt["idea"]}</strong></div>
  <div class="wc-next-shot" data-from><img src="{media(nxt["slug"], "film.webp", 1)}" alt="" width="1280" height="800" sizes="(max-width: 900px) 92vw, 50vw" loading="lazy"></div>
</div></a>
<div class="wd">
<section class="wd-end" aria-labelledby="end-t"><h2 id="end-t">What would we do with your site?</h2>
  <div><p>Send us your current website and one line about what you sell. We'll reply with our first thoughts.</p>
  <div class="btn-row"><a class="pill pill--lg" href="{CAL}" target="_blank" rel="noopener">Book a call {ARROW}</a><a class="pill pill--lg wd-ghost" href="../web-design.html#work">All case studies</a></div></div></section>
{foot(1)}
</div>
</main>
'''
    title = f"{nm} website concept | {c['field']} web design case study | Layer One"
    desc = f"{c['line']} A web design case study by Layer One: the problem, the thinking, the working site and what we'd test next."
    data = ld({"@context": "https://schema.org", "@type": "CreativeWork", "@id": f"{SITE}/web-design/{s}#work", "name": f"{nm}: {idea}", "headline": idea, "url": f"{SITE}/web-design/{s}",
               "description": c["line"], "genre": "Web design concept", "about": c["field"], "image": f"{SITE}/assets/web-design/cases/{s}/film.webp", "creator": {"@id": ORG_ID}})
    data += ld(crumbs(("Layer One", "/"), ("Web design", "/web-design"), (nm, f"/web-design/{s}")))
    css, js = files(1)
    html = head(title, desc, depth=1, og=f"assets/web-design/cases/{s}/film.webp").replace("</head>", css + faces([c, nxt], 1) + data + "\n</head>", 1)
    write(f"web-design/{s}.html", html + bar(1, True) + curly(body) + close(1).replace("</body>", js, 1))


if __name__ == "__main__":
    for c in CASES:
        page(c)
