"""/web-design: the landing page for Layer One's second service, website design and build.

Kept apart from the design systems site on purpose: its own top bar, its own styles (assets/web-design.css) and
script (assets/web-design.js), and no entry in the main navigation. Direction: .claude/skills/layer-one-site/SKILL.md.

The page is a way into the fifteen case studies (web_cases.py, web_case_pages.py): a wheel of their screens, six stacked
chapters, then all fifteen by industry. Fifteen smaller concepts follow, in GROUPS below.

Every site shown is a concept. `kind` decides the label, and the label is always visible:
  "sample"   the company is invented
  "concept"  a real company, designed on our own initiative; it is not a client
Images for the smaller concepts: assets/web-design/<slug>/{1,2,3}.webp (1800 x 1125).
"""
import re
from common import *
from optimize import crumbs, ld, ORG_ID
from web_cases import CASES, CASE, WHEEL, FEATURED, INDUSTRIES
from web_case_pages import bar, foot, files, faces, film, media, theme, STOP, curly

BASE = "assets/web-design"
LABEL = {"sample": "Sample brand", "concept": "Concept"}
NOTE = {"sample": "{n} is a brand we invented, with sample text and figures. The website is real and works.",
        "concept": "We designed this on our own initiative. {n} hasn't commissioned it and isn't a client."}
MAIL = f"mailto:{EMAIL}?subject=A%20new%20website&body=Our%20company%3A%0AOur%20current%20website%3A%0AWhat%20we%27d%20like%20it%20to%20do%3A%0A"


def P(slug, name, kind, field, idea, need, did, f, dark, alts):
    return dict(slug=slug, name=name, kind=kind, field=field, idea=idea, need=need, did=did, f=f,
                ft="#ffffff" if dark else "#0b0d12", alts=alts)


GROUPS = [
    dict(id="startups", name="Startups and deep tech",
         line="An investor or a first customer gives you one screen. We use it to show the technology working.",
         items=[
             P("kestwick", "Kestwick Robotics", "sample", "Robotics", "Move your pointer and the arm follows",
               "Factory managers want to know if the arm can reach the part.",
               "A working robot arm fills the first screen and follows your pointer, with its joint angles reading out below. A calculator then shows how many parts one cell makes in a week.",
               "#ffc61a", False, ("Kestwick home page: a robot arm above a workbench", "Three jobs the arm is used for", "A calculator for how many parts one robot cell makes")),
             P("perihel", "Perihel Orbital", "sample", "Satellites", "Raise the orbit and the figures change",
               "Buyers of satellite data want to know how often it passes over them.",
               "Drag the orbit higher and the lap time, speed and view to the horizon change with it. Pick a city to see when a satellite is overhead.",
               "#1b2c4e", True, ("Perihel home page: the Earth with satellites in orbit", "A satellite picture with a slider between two views", "A chart of when satellites pass over a chosen city")),
             P("sillamere", "Sillamere", "sample", "Image sensors", "Light the chip with your pointer",
               "Engineers compare parts by speed, power and package.",
               "The first screen is the chip itself, and it lights up as you move across it. A filterable table then gets an engineer to the right part number.",
               "#4a3a7a", True, ("Sillamere home page: a glowing image sensor seen up close", "Two ways of processing a picture, compared by time", "A table of sensors that can be filtered by use")),
             P("farrowind", "Farrowind Aircraft", "sample", "Cargo drones", "Add weight and watch the range shrink",
               "Hospitals and mines ask the same thing: how much, how far, how long.",
               "A relief map with the aircraft on it. Load it up and the towns within reach change, along with the range and flight time.",
               "#d9d8cf", False, ("Farrowind home page: a cargo drone flying over a mountain map", "Delivery times by lorry, helicopter and drone", "A dimensioned drawing of the FW-1 aircraft")),
         ]),
    dict(id="chemicals", name="Chemicals and materials",
         line="A chemical buyer arrives with a grade, a CAS number or a shade in mind. We get them to it, then to a sample request.",
         items=[
             P("kubo", "Kubo", "concept", "Speciality chemicals", "Every product as a molecule you can turn",
               "Lab teams need the exact grade, the CAS number and the purity before they'll write an email.",
               "Thirteen products, each with its own molecule, its own page and its figures. One slider shows oil and water separating, which explains the oilfield range faster than a paragraph can. Nineteen pages in all.",
               "#1d3f9e", True, ("Kubo home page: a 3D molecule on blue", "The product range drawn as chemical structures with CAS numbers", "A slider that separates oil from water")),
             P("arbuda", "Arbuda", "concept", "Dyes", "Thirty-eight dyes, shown on cloth",
               "Dye buyers order by shade and index number.",
               "The first screen is the range itself, dyed onto fabric. Buyers search it, pick shades, and the list fills in their sample request.",
               "#f0532a", False, ("Arbuda home page: a row of dyed fabrics from yellow to green", "Four families of dye with every shade named", "Food colours and direct dyes, each shown as a swatch")),
             P("bd-aromatics", "B.D. Aromatics", "concept", "Mint oils", "From the leaf to the crystal",
               "Flavour and pharma buyers want to know where the oil comes from and what form it's in.",
               "Five panels take you from the mint field through the oils to menthol crystals. Every oil and crystal can be asked for by grade.",
               "#1e7a4a", True, ("B.D. Aromatics home page: mint leaves, oils and menthol crystals side by side", "The range of oils and crystals", "Where the products are used")),
             P("cindral", "Cindral", "sample", "Green chemistry", "Open the valve and follow the gas",
               "Plant owners want proof that nothing goes missing between waste gas and product.",
               "Gas streams through a reactor on the first screen. Below it, a flow chart accounts for every kilogram that goes in.",
               "#bcdccd", False, ("Cindral home page: gas flowing through a reactor full of copper beads", "A flow chart of what goes in and what comes out", "Four products that can be made on site")),
         ]),
    dict(id="fashion", name="Clothing and textiles",
         line="Buyers think in styles, colours and quantities. We let them build the order before they write to you.",
         items=[
             P("nagesh-knit", "Nagesh Knit", "concept", "Knitwear", "An order sheet you can wear",
               "Retail buyers send long emails back and forth to agree a style, a colour and sizes.",
               "Choose a garment, change its colour and count the pieces. The finished sheet goes with the enquiry, so the first reply can be about price and dates.",
               "#a23c22", True, ("Nagesh Knit home page: seven garments on a rail", "The ranges for children, women and men", "The order sheet, with a jumper that changes colour")),
             P("namdev", "Namdev", "concept", "Printed clothing", "Print comes first",
               "Buyers choose the print before they choose the dress.",
               "The rail shows Jaipur prints on finished garments, and any of them can be tried in another colour.",
               "#ead9c3", False, ("Namdev home page: printed dresses on a rail", "Women's and girls' ranges in printed cloth", "A printed dress that changes colour")),
             P("red-fort", "Red Fort", "concept", "Safety workwear", "Kit out a crew in two minutes",
               "Safety managers buy to a standard, for a headcount.",
               "Garments are grouped by the hazard they protect against, with the standards near the top. The order sheet lets them pick the garment, the colour and the sizes.",
               "#d9571f", False, ("Red Fort home page: coveralls and hi-vis jackets on a rail", "Workwear grouped by hazard", "The order sheet, showing an orange coverall")),
             P("priva", "Priva", "concept", "Home textiles", "The first screen is the cloth",
               "Importers want to feel the fabric, and a website can't do that.",
               "So the stitched cloth fills the screen, close enough to see the weave. A colour lab turns any design into a throw or a cushion.",
               "#efb23e", False, ("Priva home page: patchwork cloth filling the screen", "Bed covers and cushions", "The colour lab, showing a fringed throw")),
         ]),
    dict(id="consumer", name="Consumer, property and play",
         line="People decide in a second whether a brand is for them. These start with something to do.",
         items=[
             P("oddpea", "Oddpea", "sample", "Drinks", "Pick a flavour, change the whole page",
               "Shoppers want to know what it tastes like, what's in it and how to get a box.",
               "The cans spin, and the page takes on the colour of whichever flavour you choose. Then you fill a box, can by can, and see the price add up.",
               "#ffb3d1", False, ("Oddpea home page: three spinning cans on pink", "A box to fill with cans, with a running total", "Nutrition facts as large coloured cards")),
             P("doorling", "Doorling", "sample", "Property management", "Every flat in the building, one click away",
               "Landlords want the rent, the repairs and the state of the walls in one place.",
               "A whole apartment block stands on the first screen. Click a flat and its rent, repairs or wall inspection opens.",
               "#a9d6ee", False, ("Doorling home page: a red brick apartment block", "Rent collected this month", "A drone inspection marking a crack in a wall")),
             P("tumblewick", "Tumblewick Games", "sample", "Mobile games", "The website is the first level",
               "Nobody downloads a puzzle game because of a paragraph.",
               "The first screen is a puzzle, and you can play it straight away. The other games sit on a shelf below.",
               "#5b3fc4", True, ("Tumblewick home page: a playable puzzle of glowing vines", "The studio's other games", "How the studio makes a game")),
         ]),
]
ALL = {p["slug"]: p for g in GROUPS for p in g["items"]}
GETS = [("Structure and copy", "We work out who's visiting and what they need to see first, then write the pages. You check the facts."),
        ("A design of your own", "Type, colour and artwork drawn from your product. No theme, and no page that would suit your competitor."),
        ("Something to use", "A configurator, a calculator, a 3D model or a playable demo, when it explains the product faster than text."),
        ("A site that's built", "Working pages, checked on phones and laptops and with a keyboard. Design and build come from the same people."),
        ("Enquiries that arrive complete", "Forms that carry the product, the quantity or the shade, so your first reply can be a quote."),
        ("Found and fast", "Page titles, descriptions, structured data and light images, so search engines and slow phones can both cope.")]
STEPS = [("Talk", "A 30-minute call about what you sell, who buys it and what your current site isn't doing."),
         ("First screen", "We design the opening screen first. If the idea is right there, the rest of the site follows from it."),
         ("Full site", "Every page, written, designed and built, for you to click through and comment on."),
         ("Launch", "We put it live on your domain, move your old links across and show you how to update it.")]
FAQ_GROUPS = [
    ("Choosing us", [
        ("These are concepts. Why should we trust you with a real site?", 'Because you can use them. The companies didn\'t commission us, so we have no sales results to quote. But each case study includes the working site, the problem we saw and the options we turned down. Open <a href="web-design/capquest.html#try">CapQuest</a> and move the sliders, then decide whether you\'d want that thinking on your own site.'),
        ("Why not use a template or an AI website builder?", "If you need a tidy page with your address and services, use one. It'll be cheaper. We're worth paying when your product is hard to explain, when buyers compare you with similar companies, or when your current site makes you look smaller than you are."),
        ("We're a manufacturer, not a startup. Is this for us?", 'Yes. Buyers often judge a supplier by its website before they ask for a sample. <a href="web-design/nichem.html">Nichem</a> shows how we\'d do it for a dye maker: the range on real-looking cloth, and a sample request that fills in as you browse.'),
        ("Is this the same Layer One that builds design systems?", "Yes. It's one studio with two separate services. Design systems are for product teams with software to scale. Web design is for companies that need a website."),
    ]),
    ("Price and scope", [
        ("How much does a website cost?", "It depends on three things: how many pages you need, whether we write the words, and whether it includes something custom such as a calculator or 3D model. After a 30-minute call we send one fixed price in writing, with what's included. There's no hourly billing."),
        ("Can we start with one page?", "Yes, and it's often the right start. Eleven of our fifteen case studies are a single page. If one page makes your case, you can add more when you have a reason to."),
        ("How long does it take?", "The proposal gives you a launch date. Two things move it most: how much we build specially for you, and how quickly your side can check facts and give feedback. If you have a fixed date, such as a trade fair or a funding announcement, tell us on the first call."),
    ]),
    ("Working together", [
        ("What do you need from us to begin?", "Your current site if you have one, whatever you send customers now, such as a brochure or a sales deck, and one person who can make decisions. The most useful thing is the list of questions buyers ask you again and again."),
        ("We don't have good copy or photos. Is that a problem?", 'No. We write the pages and you check the facts. When photos are missing we can draw the product or build it in code, as we did with the circuit boards for <a href="web-design/metari.html">Metari</a>. If real photos would do the job better, we\'ll say so.'),
        ("What if we don't like the design?", "You'll know early. We design the first screen before anything else, so you react to one idea, not a finished site. If it's wrong, we change direction there, before the other pages exist."),
    ]),
    ("Launch and after", [
        ("Will a new site hurt our Google rankings?", "Moving a site always carries some risk, and most of it comes from broken links. We list your existing pages, point each old address to its new one, and carry over the titles and content that already bring people in. Nobody can honestly promise you a ranking."),
        ("Will all this motion make the site slow?", "It shouldn't. The code for the first page of each case study site is between 8 and 20 KB compressed, less than a single photo. Images and video are extra, so we compress them and load them only when they're needed. Motion switches off for people who ask their device for less."),
        ("Can we update it ourselves?", "Yes. Tell us on the first call who'll look after it. We choose the setup to suit that person, and show them how it works before we hand over."),
    ]),
]


def badge(p):
    return f'<span class="wd-badge">{LABEL[p["kind"]]}</span>'


def img(p, n, sizes, lazy=True):
    return (f'<img src="{BASE}/{p["slug"]}/{n}.webp" alt="{p["alts"][n - 1]}" width="1800" height="1125" sizes="{sizes}"'
            + (' loading="lazy">' if lazy else '>'))


def tile(p):
    return f'''<li class="wd-mini" id="{p["slug"]}" style="--f:{p["f"]};--ft:{p["ft"]}" data-in>
      {img(p, 1, "(max-width: 760px) 46vw, 24vw")}
      <h4>{p["name"]}</h4><p>{p["idea"]}</p><p class="wd-meta"><span>{p["field"]}</span>{badge(p)}</p>
      <a class="wd-open" href="{BASE}/{p["slug"]}/1.webp" data-open="{p["slug"]}" aria-label="Look inside {p["name"]}">Look inside</a>
    </li>'''


def sheet(p):
    """What the dialog shows. A <template>, so its images load only when it is opened."""
    s = "(max-width: 760px) 94vw, 1100px"
    return f'''<template id="t-{p["slug"]}"><div class="wd-sheet" style="--f:{p["f"]};--ft:{p["ft"]}">
    <header><p class="wd-meta"><span>{p["field"]}</span>{badge(p)}</p><h2 id="wd-dt" tabindex="-1">{p["name"]}: {p["idea"][0].lower() + p["idea"][1:]}</h2></header>
    {img(p, 1, s)}
    <dl><div><dt>What the buyer needs</dt><dd>{p["need"]}</dd></div><div><dt>What we designed</dt><dd>{p["did"]}</dd></div></dl>
    {img(p, 2, s)}{img(p, 3, s)}
    <p class="wd-note">{NOTE[p["kind"]].format(n=p["name"])}</p>
  </div></template>'''


count = len(CASES)
low = lambda t: t if t[:2].isupper() else t[0].lower() + t[1:]
names = "".join(
    f'''<li><a href="web-design/{c["slug"]}.html" data-w="{c["slug"]}" data-name="{c["name"]}" data-f="{c["f"]}" data-ft="{c["ft"]}" data-field="{c["field"]}" data-idea="{c["idea"]}" data-line="{c["line"]}" data-font="'L1 {c["font"][0]}', sans-serif" data-weight="{c["font"][2]}" data-stretch="{c.get("stretch", 100)}%" data-src="{media(c["slug"], "film-s.mp4")}" data-img="{media(c["slug"], "film-s.webp")}">{c["name"].replace(" Therapeutics", "").replace(" Industries", "")}</a></li>'''
    for c in (CASE[s] for s in WHEEL))
first = CASE[WHEEL[0]]


def chapter(c):
    return f'''<li class="wd-slot"><article class="wd-chapter" data-chapter data-morph-box style="{theme(c)}">
      <div class="wd-ch-text"><p class="wd-ch-who">{c["name"]}<span>{c["field"]}</span></p><h3>{c["idea"]}</h3>
        <dl><dt>The problem</dt><dd>{c["prob"]}</dd><dt>Our approach</dt><dd>{c["appr"]}</dd></dl>
        <a class="pill pill--lg wd-ch-go" href="web-design/{c["slug"]}.html" data-morph aria-label="Read the {c["name"]} case study">Read the case study {ARROW}</a></div>
      <div class="wd-ch-shot" data-from>{film(c, "film", c["name"] + " site in use: " + low(c["filmt"]))}</div>
    </article></li>'''


def card(c):
    return f'''<li class="wd-card" id="c-{c["slug"]}" data-ind="{c["ind"]}" style="{theme(c)}" data-in><a href="web-design/{c["slug"]}.html" data-morph data-morph-box>
      <div class="wd-card-shot" data-from><img src="{media(c["slug"], "1.webp")}" alt="{c["name"]} site, opening screen" width="1800" height="1125" sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 31vw" loading="lazy"><video muted loop playsinline preload="none" data-hover="{media(c["slug"], "film-s.mp4")}" aria-hidden="true"></video></div>
      <h3>{c["name"]}</h3><p>{c["line"]}</p><span class="wd-card-f">{c["field"]}</span></a></li>'''


chips = f'<button type="button" data-filter="all" aria-pressed="true">All</button>' + "".join(f'<button type="button" data-filter="{k}" aria-pressed="false">{t}</button>' for k, t in INDUSTRIES)
small = "".join(f'<section aria-labelledby="{g["id"]}-t"><header><h3 id="{g["id"]}-t">{g["name"]}</h3><p>{g["line"]}</p></header><ul class="wd-minis">{"".join(tile(p) for p in g["items"])}</ul></section>' for g in GROUPS)
gets = "".join(f"<li><h3>{a}</h3><p>{b}</p></li>" for a, b in GETS)
steps = "".join(f"<li><h3>{a}</h3><p>{b}</p></li>" for a, b in STEPS)
faqs = "".join(f'<section><h3>{g}</h3><div class="faq">' + "".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in qs) + "</div></section>" for g, qs in FAQ_GROUPS)
FAQS = [(q, curly(re.sub("<[^>]+>", "", a))) for _, qs in FAQ_GROUPS for q, a in qs]

body = f'''<main id="main">
<section class="wd-hero" data-wheel style="--f:{first["f"]};--ft:{first["ft"]}">
  <div class="wd-hero-top">
    <h1>Websites that show what you make</h1>
    <div><p>Layer One is a web design agency for startups and established businesses. We find the one thing your visitors need to understand, then build a site where they can see it for themselves.</p>
    <div class="btn-row"><a class="pill pill--lg wd-solid" href="{CAL}" target="_blank" rel="noopener">Book a call {ARROW}</a><a class="pill pill--lg wd-ghost" href="#work">See the work</a></div></div>
  </div>
  <div class="wd-ring"><canvas aria-hidden="true"></canvas><img data-flat src="{media(first["slug"], "film-s.webp")}" alt="{first["name"]} home page" width="800" height="500"><div class="wd-ghosted" data-from hidden></div></div>
  <div class="wd-now">
    <button class="wd-arrow" type="button" data-prev aria-label="Previous project">{ARROW}</button>
    <div data-cap data-morph-box><p data-name>{first["name"]}, {low(first["field"])}</p><p class="wd-now-idea" data-idea style="font-family:'L1 {first["font"][0]}', sans-serif;font-weight:{first["font"][2]}">{first["idea"]}</p><p data-line>{first["line"]}</p>
      <a class="pill pill--lg wd-solid" data-open-case href="web-design/{first["slug"]}.html">Open the case study {ARROW}</a></div>
    <button class="wd-arrow" type="button" data-next aria-label="Next project">{ARROW}</button>
  </div>
  <nav class="wd-names" aria-label="Case studies"><ul>{names}</ul>{STOP}</nav>
</section>

<section class="wd-six" id="work" aria-labelledby="six-t">
  <header class="wd wd-head"><h2 id="six-t">Six problems, and what we built</h2>
  <p>These are concepts for real companies. We chose them, researched them and built working sites on our own initiative. They aren't clients, and we say so on every one.</p></header>
  <ol class="wd-stack">{"".join(chapter(CASE[s]) for s in FEATURED)}</ol>
</section>

<div class="wd">
<section class="wd-sec" id="all" aria-labelledby="all-t">
  <div class="wd-head"><h2 id="all-t">Find one like yours</h2><p>Each case study covers the problem, the decisions we made, the working site and what we'd test next.</p></div>
  <div class="wd-filter" role="group" aria-label="Filter by industry">{chips}<span data-count role="status">{count} projects</span></div>
  <ul class="wd-cards">{"".join(card(c) for c in CASES)}</ul>
</section>

<section class="wd-sec wd-more" id="more" aria-labelledby="more-t">
  <div class="wd-head"><h2 id="more-t">More concepts, briefly</h2><p>Fifteen smaller studies for deep tech, chemicals, clothing and consumer brands. Some of these brands are invented, and each is labelled.</p></div>
  {small}
</section>

<section class="wd-sec" id="included" aria-labelledby="inc-t">
  <h2 id="inc-t">What you get</h2>
  <ul class="wd-gets">{gets}</ul>
</section>

<section class="wd-sec" id="process" aria-labelledby="pro-t">
  <h2 id="pro-t">How a project runs</h2>
  <ol class="wd-steps">{steps}</ol>
</section>

<section class="wd-sec wd-two" aria-labelledby="who-t">
  <h2 id="who-t">One studio, two services</h2>
  <div>
    <p>Layer One is led by Aniket Pandey, whose design systems work, as an employee, includes CARS24, IBM and JPMorgan Chase. The same care over type, spacing and components goes into every website.</p>
    <p>If you have a software product and a team that needs shared foundations, that's our other service.</p>
    <a class="pill wd-ghost" href="index.html">Layer One design systems {ARROW}</a>
  </div>
</section>

<section class="wd-sec wd-faq" id="questions" aria-labelledby="faq-t">
  <header><h2 id="faq-t">Questions worth asking first</h2>
    <p>Something else on your mind? <a href="contact.html">Ask us</a>. Aniket replies within one working day.</p></header>
  <div>{faqs}</div>
</section>

<section class="wd-end" aria-labelledby="end-t">
  <h2 id="end-t">What should your first screen do?</h2>
  <div><p>Send us your current website and one line about what you sell. We'll reply with our first thoughts.</p>
  <div class="btn-row"><a class="pill pill--lg" href="{CAL}" target="_blank" rel="noopener">Book a call {ARROW}</a><a class="pill pill--lg wd-ghost" href="{MAIL}">{EMAIL}</a></div></div>
</section>
{foot()}
</div>
</main>
<dialog class="wd-dialog" aria-labelledby="wd-dt"><div class="wd-dbar"><button class="pill" type="button" data-dprev>Previous</button><button class="pill" type="button" data-dnext>Next</button><button class="pill" type="button" data-close>Close</button></div><div data-body></div></dialog>
{"".join(sheet(p) for p in ALL.values())}
'''

title = "Web Design Agency for Startups and Manufacturers | Layer One"
desc = "Layer One designs and builds websites for startups and established businesses. Fifteen case studies in biotech, climate, software, industry and consumer brands, each with a working site you can use."
data = ld({"@context": "https://schema.org", "@type": "Service", "@id": SITE + "/web-design#service", "name": "Web design",
           "serviceType": "Web design and development", "url": SITE + "/web-design", "description": desc,
           "provider": {"@id": ORG_ID}, "areaServed": "Worldwide"})
data += ld({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQS]})
data += ld(crumbs(("Layer One", "/"), ("Web design", "/web-design")))
css, js = files()

if __name__ == "__main__":
    html = head(title, desc, og="assets/og/web-design.jpg").replace("</head>", css + faces(CASES) + data + "\n</head>", 1)
    write("web-design.html", html + bar() + curly(body) + close().replace("</body>", js, 1))
