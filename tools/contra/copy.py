"""Writes the Contra copy: python3 tools/contra/copy.py <kit dir>
Per project: case-study.md (to read) and case-study.html (to paste, headings kept). Also data.json for the publishing page.
All words come from web_cases.py. Every project says it's a concept: the companies are not clients."""
import html, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + "/../build")
from web_cases import CASE
# running order on the profile. The first six are the ones to feature: the founder's shortlist, ordered so neighbours differ in colour
ORDER = ["lorikeet", "mainrose", "metari", "orbitaid", "measurem", "laronix", "collamo", "case45", "chargze", "indices", "thermai", "earthen", "capquest", "nichem", "plutas"]
INDUSTRY = dict(lorikeet="Biotechnology", mainrose="Beauty and fragrance", metari="Recycling and AI", orbitaid="Space", measurem="Sports technology", laronix="Medical devices", collamo="SaaS and marketing",
                case45="Healthcare AI", chargze="Electric vehicles", indices="Developer tools and AI", thermai="Cloud and clean energy", earthen="Clean energy", capquest="Fintech and SaaS", nichem="Chemicals and textiles", plutas="Insurance and climate")
# titles follow the ones already on the profile: name | what a buyer would search for (Concept)
TITLE = dict(lorikeet="Biotech Website with an Interactive Drug Explainer", mainrose="Fragrance Website with a Day-Long Scent Timeline", metari="Industrial AI Website with a Live Board Inspector", orbitaid="Space Website with an Interactive Fuel Chart",
             measurem="Sports Analytics Website with a Live Pitch", laronix="Medical Device Website with an Interactive Voice Demo", collamo="SaaS Website with a Working Review Demo", case45="Cancer AI Website with a Live Tissue Lens",
             chargze="EV Charging Website with an Interactive Route Map", indices="AI Developer Tool Website with a Replayable Race", thermai="Cloud GPU Website with an Interactive Street", earthen="Clean Energy Website with a Savings Calculator",
             capquest="Fintech Website with a Live Round Calculator", nichem="Chemicals Website with a Sample Request Builder", plutas="Climate Insurance Website with a Rain Simulator")
SKILLS = ["Interaction Designer", "Product Designer", "Web Designer"]; TOOLS = ["HTML", "CSS", "JavaScript"]
q = lambda s: s.replace("'", "’")


def blocks(c):
    n = c["name"]; link = f"https://www.layerone.co.in/web-design/{c['slug']}"
    return [("media", "2-film.mp4", c["filmt"]), ("p", c["film"]),
            ("p", c["over"]), ("p", c["ctx"]),
            ("quote", f"This is a self-initiated concept. We chose {n}, researched it and built a working site on our own initiative. {n} hasn't commissioned it and isn't a client."),
            ("h", "The problem"), ("media", "3-idea.jpg", c["prob"]), ("p", c["probt"]),
            ("p", "Who the site has to answer:"), ("ul", [(a, b) for a, b in c["who"]]),
            ("h", "The approach"), ("p", c["appr"] + " " + c["apprt"]),
            ("h", "Three decisions"), ("ol", [(f"{a}, not {b if b.startswith('SAFE') else b[0].lower() + b[1:]}", w) for a, b, w in c["chose"]]),
            ("h", "Up close"), ("media", "4-detail.mp4", c["dett"]), ("p", c["det"]),
            ("h", "The page, section by section"), ("media", "5-page.jpg", "Desktop, 1440px"), ("ul", c["parts"]),
            ("h", "Type and colour"), ("media", "6-type.jpg", f"{c['font'][0]} and the palette"), ("p", c["type"] + " " + c["colour"]),
            ("h", "On a phone"), ("media", "7-phones.jpg", "Mobile, 390px"),
            ("h", "What we made"), ("ul", c["made"]), ("p", c["now"]),
            ("h", "What we'd test next"), ("p", c["test"]),
            ("p", f"Use the working site and read the full case study: {link}")]


def md(bs):
    o = []
    for b in bs:
        k, v = b[0], b[1]
        o.append({"h": lambda: f"## {v}", "p": lambda: v, "quote": lambda: f"> {v}", "media": lambda: f"[ADD {v} | caption: {b[2]}]",
                  "ul": lambda: "\n".join(f"- **{i[0]}.** {i[1]}" if isinstance(i, tuple) else f"- {i}" for i in v), "ol": lambda: "\n".join(f"{n}. **{i[0]}.** {i[1]}" for n, i in enumerate(v, 1))}[k]())
    return q("\n\n".join(o)) + "\n"


def ht(bs):
    e = lambda s: html.escape(q(s), quote=False); o = []
    li = lambda i: f"<li><strong>{e(i[0])}.</strong> {e(i[1])}</li>" if isinstance(i, tuple) else f"<li>{e(i)}</li>"
    for b in bs:
        k, v = b[0], b[1]
        o.append(f"<{k}>{''.join(map(li, v))}</{k}>" if k in ("ul", "ol") else f"<p>[Add {v}. Caption: {e(b[2])}]</p>" if k == "media" else f"<{dict(h='h2', p='p', quote='blockquote')[k]}>{e(v)}</{dict(h='h2', p='p', quote='blockquote')[k]}>")
    return "\n".join(o)


if __name__ == "__main__":
    out = sys.argv[1]; data = []
    for n, s in enumerate(ORDER, 1):
        c = CASE[s]; d = f"{out}/{n:02d}-{s}"; os.makedirs(d, exist_ok=True); bs = blocks(c)
        r = dict(slug=s, dir=f"{n:02d}-{s}", n=n, feature=n <= 6, name=q(c["name"]), title=q(f"{c['name']} | {TITLE[s]} (Concept)"),
                 preview=q(f"{c['line']} A self-initiated website concept, designed and built by Layer One."), link=f"https://www.layerone.co.in/web-design/{s}", skills=SKILLS, tools=TOOLS, industry=INDUSTRY[s], f=c["f"], ft=c["ft"], html=ht(bs))
        data.append(r)
        head = f"# {r['title']}\n\n- **Preview description:** {r['preview']}\n- **Cover:** 1-cover.jpg\n- **Skills:** {', '.join(SKILLS)}\n- **Tools:** {', '.join(TOOLS)}\n- **Industry:** {r['industry']}\n- **Client field:** leave empty (concept)\n- **Project link:** {r['link']}\n\n---\n\n"
        open(d + "/case-study.md", "w").write(head + md(bs)); open(d + "/case-study.html", "w").write(f"<!doctype html><meta charset=utf-8><title>{html.escape(r['title'])}</title><body style='max-width:680px;margin:40px auto;font:17px/1.6 system-ui'>\n{r['html']}\n")
    json.dump(data, open(out + "/data.json", "w"), ensure_ascii=False, indent=1)
    for r in data: print(r["n"], r["title"], "|", len(r["preview"]))
