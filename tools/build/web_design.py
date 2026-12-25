"""/web-design: the landing page for Layer One's second service, website design and build.

Kept apart from the design systems site on purpose: its own top bar, its own styles (assets/web-design.css) and
script (assets/web-design.js), and no entry in the main navigation. Direction: .claude/skills/layer-one-site/SKILL.md.

Every site shown is a concept. `kind` decides the label, and the label is always visible:
  "sample"   the company is invented
  "concept"  a real company, designed on our own initiative; it is not a client
Images: assets/web-design/<slug>/{1,2,3}.webp (1800 x 1125). Clips: assets/web-design/video/<slug>.mp4.
"""
from common import *
from optimize import crumbs, ld, ORG_ID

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
             P("metari", "Metari", "concept", "Circuit board recycling", "A conveyor belt that prices every board",
               "Recyclers often sell circuit boards without knowing what each one is worth.",
               "Boards roll past a scanner on the first screen, and each part is tagged to resell or to recover. Further down, you can pick a part and see where it should go.",
               "#0b4a33", True, ("Metari home page: circuit boards passing a scanner on a conveyor belt", "An interactive circuit board with one part highlighted", "A chart of how much electronic waste is recycled")),
             P("case45", "Case45", "concept", "Cancer AI", "The tissue slide is the first screen",
               "Cancer specialists want evidence before they want a product tour.",
               "The page opens on a stained tissue sample, with the model's reading of it under a lens. The trial results come next, each with the journal it was published in.",
               "#2c1147", True, ("Case45 home page: a stained tissue slide under a lens", "A dark section quoting the earliest record of cancer", "A section explaining that the engine works from an existing sample")),
             P("indices", "Indices", "concept", "AI web agent", "A race you can replay",
               "Developers don't believe speed claims until they see one run.",
               "One published benchmark task replays against the clock, with the time and cost of each agent beside it. Setup is one line you can copy.",
               "#ff9478", False, ("Indices home page: a timed race between web agents", "A real prompt with the agent's answer in a table", "A one-line setup command with a copy button")),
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
STAGE = [("kubo", "Turn a molecule"), ("oddpea", "Change the flavour"), ("nagesh-knit", "Colour the order"),
         ("kestwick", "Move the arm"), ("perihel", "Raise the orbit")]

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
FAQS = [("Are these companies your clients?", "No. Every site on this page is a concept we designed and built ourselves. Some are for brands we invented. Others are for real companies we wanted to design for; they haven't commissioned the work, and each one is labelled. They show how we'd approach a business like yours."),
        ("How much does a website cost?", "It depends on the number of pages and whether you need something custom, such as a product configurator or 3D. After a short call we send one fixed price in writing, with what's included and a launch date."),
        ("Do you build the site or only design it?", "Both. Everything on this page was built as a working website, not drawn as a picture."),
        ("Can you work with a business that isn't a startup?", "Yes. Manufacturers, exporters and shops often gain the most, because buyers judge a supplier by its website before they ask for a sample."),
        ("Can we update the site ourselves?", "Yes. On the first call, tell us who will look after it. We choose the setup to suit them and show them how it works."),
        ("Is this the same Layer One that builds design systems?", "Yes. It's the same studio, with two separate services. Design systems are for product teams with software to scale. Web design is for companies that need a website.")]


def badge(p):
    return f'<span class="wd-badge">{LABEL[p["kind"]]}</span>'


def img(p, n, sizes, lazy=True):
    return (f'<img src="{BASE}/{p["slug"]}/{n}.webp" alt="{p["alts"][n - 1]}" width="1800" height="1125" sizes="{sizes}"'
            + (' loading="lazy">' if lazy else '>'))


def tile(p, span, lead=False):
    sizes = "(max-width: 760px) 92vw, " + ("(max-width: 1360px) 60vw, 800px" if lead else "46vw" if span == 6 else "30vw")
    text = f'<h4>{p["name"]}</h4><p class="wd-idea">{p["idea"]}</p>'
    if lead:
        text += f'<dl><dt>What the buyer needs</dt><dd>{p["need"]}</dd><dt>What we designed</dt><dd>{p["did"]}</dd></dl>'
    return f'''<article class="wd-tile wd-s{span}{" wd-lead" if lead else ""}" id="{p["slug"]}" style="--f:{p["f"]};--ft:{p["ft"]}">
      <div class="wd-shot">{img(p, 1, sizes)}</div>
      <div class="wd-cap">{text}<p class="wd-meta"><span>{p["field"]}</span>{badge(p)}</p>
      <a class="wd-open" href="{BASE}/{p["slug"]}/1.webp" data-open="{p["slug"]}" aria-label="Look inside {p["name"]}">Look inside {ARROW}</a></div>
    </article>'''


def group(g):
    lead, rest = g["items"][0], g["items"][1:]
    span = 4 if len(rest) == 3 else 6
    return f'''<section class="wd-group" id="{g["id"]}" aria-labelledby="{g["id"]}-t">
    <header><h3 id="{g["id"]}-t">{g["name"]}</h3><p>{g["line"]}</p></header>
    <div class="wd-grid">{tile(lead, 12, True)}{"".join(tile(p, span) for p in rest)}</div>
  </section>'''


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


stage_slides = "".join(
    f'''<div class="wd-slide{" is-on" if i == 0 else ""}" data-slide="{s}"><video muted playsinline preload="{"metadata" if i == 0 else "none"}" width="1280" height="800" poster="{BASE}/{s}/{3 if s == "nagesh-knit" else 1}.w1200.webp" aria-label="{ALL[s]["name"]}: {ALL[s]["idea"]}"><source src="{BASE}/video/{s}.mp4?v={ver(f"{BASE}/video/{s}.mp4")}" type="video/mp4"></video></div>'''
    for i, (s, _) in enumerate(STAGE))
stage_tabs = "".join(
    f'<li><button type="button" data-go="{s}" data-f="{ALL[s]["f"]}" aria-pressed="{"true" if i == 0 else "false"}"><b>{t}</b><span>{ALL[s]["name"]}, {ALL[s]["field"].lower()}</span><i aria-hidden="true"></i></button></li>'
    for i, (s, t) in enumerate(STAGE))
count = sum(len(g["items"]) for g in GROUPS)
jumps = "".join(f'<a href="#{g["id"]}">{g["name"]} <span>{len(g["items"])}</span></a>' for g in GROUPS)
gets = "".join(f"<li><h3>{a}</h3><p>{b}</p></li>" for a, b in GETS)
steps = "".join(f"<li><h3>{a}</h3><p>{b}</p></li>" for a, b in STEPS)
faqs = "".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in FAQS)

bar = f'''<header class="topbar wd-bar"><div class="topbar-in">
  <div class="wd-brand"><a class="logo" href="index.html" aria-label="Layer One, home">{LOGO}<span>LAYER ONE</span></a><a class="wd-svc" href="#main">Web design</a></div>
  <nav class="topnav" aria-label="Web design"><a href="#work">Work</a><a href="#included">What you get</a><a href="#process">Process</a><a href="#questions">Questions</a></nav>
  <button class="pill menu-btn" type="button" aria-expanded="false">Menu</button>
  <a class="pill book" href="{CAL}" target="_blank" rel="noopener">Book a call</a>
</div></header>
'''

body = f'''<main id="main" class="wd">
<section class="wd-hero">
  <h1>Websites that show what you make</h1>
  <div class="wd-intro">
    <p>Layer One is a web design agency for startups and established businesses. We design and build sites where the first screen does something: it turns, measures, plays or takes the order.</p>
    <div class="btn-row"><a class="pill pill--accent pill--lg" href="{CAL}" target="_blank" rel="noopener">Book a call {ARROW}</a><a class="pill pill--lg wd-ghost" href="#work">See the work</a></div>
  </div>
  <div class="wd-stage" data-wd-stage style="--f:{ALL[STAGE[0][0]]["f"]}">
    <div class="wd-screen">{stage_slides}</div>
    <div class="wd-ctl"><ul class="wd-tabs">{stage_tabs}</ul><button class="wd-toggle" type="button" data-wd-toggle aria-label="Pause the recordings"><svg viewBox="0 0 16 16" aria-hidden="true"><rect class="i-pause" x="3.5" y="3" width="3" height="10" rx="1"/><rect class="i-pause" x="9.5" y="3" width="3" height="10" rx="1"/><path class="i-play" d="M4.5 2.8v10.4L13 8z"/></svg></button></div>
  </div>
</section>

<section class="wd-work" id="work" aria-labelledby="work-t">
  <div class="wd-head"><h2 id="work-t">{count} sites, by industry</h2>
  <p>Every site here is a concept we designed and built ourselves, not client work. Some brands are invented. The others are real companies that haven't commissioned us, and each is labelled.</p></div>
  <nav class="wd-jump" aria-label="Industries">{jumps}</nav>
  {"".join(group(g) for g in GROUPS)}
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

<section class="wd-sec wd-two" id="questions" aria-labelledby="faq-t">
  <h2 id="faq-t">Questions</h2>
  <div class="faq">{faqs}</div>
</section>

<section class="wd-end" aria-labelledby="end-t">
  <h2 id="end-t">What should your first screen do?</h2>
  <div><p>Send us your current website and one line about what you sell. We'll reply with our first thoughts.</p>
  <div class="btn-row"><a class="pill pill--lg" href="{CAL}" target="_blank" rel="noopener">Book a call {ARROW}</a><a class="pill pill--lg wd-ghost" href="{MAIL}">{EMAIL}</a></div></div>
</section>
<footer class="wd-foot"><p>Layer One, Bangalore, India. Working with companies worldwide.</p>
  <ul><li><a href="index.html">Design systems</a></li><li><a href="studio.html">Studio</a></li><li><a href="{LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a></li><li><a href="{X}" target="_blank" rel="noopener">X</a></li></ul></footer>
</main>
<dialog class="wd-dialog" aria-labelledby="wd-dt"><div class="wd-dbar"><button class="pill" type="button" data-prev>Previous</button><button class="pill" type="button" data-next>Next</button><button class="pill" type="button" data-close>Close</button></div><div data-body></div></dialog>
{"".join(sheet(p) for p in ALL.values())}
'''

title = "Web Design Agency for Startups and Manufacturers | Layer One"
desc = "Layer One designs and builds websites for startups and established businesses. See 18 working concepts for deep tech, chemicals, clothing and consumer brands."
data = ld({"@context": "https://schema.org", "@type": "Service", "@id": SITE + "/web-design#service", "name": "Web design",
           "serviceType": "Web design and development", "url": SITE + "/web-design", "description": desc,
           "provider": {"@id": ORG_ID}, "areaServed": "Worldwide"})
data += ld({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQS]})
data += ld(crumbs(("Layer One", "/"), ("Web design", "/web-design")))
css = f'<link rel="stylesheet" href="assets/web-design.css?v={ver("assets/web-design.css")}">'
js = f'<script src="assets/web-design.js?v={ver("assets/web-design.js")}" defer></script>\n</body>'

if __name__ == "__main__":
    html = head(title, desc, og="assets/og/web-design.jpg").replace("</head>", css + data + "\n</head>", 1)
    write("web-design.html", html + bar + body + close().replace("</body>", js, 1))
