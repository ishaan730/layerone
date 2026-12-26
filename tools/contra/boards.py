"""Draws the Contra boards for the fifteen web design concepts: 1600 x 1200, one system, each in its project's own colour and type.
  python3 tools/contra/boards.py <captures dir> <html dir>     writes one HTML file per board; render.js turns them into images
Words and colours come from tools/build/web_cases.py, so the site and Contra can't drift apart.
  1 cover   the opening screen (Contra's cover must be a still)      5 page    the whole page, in two columns
  2 film    the main interaction (video laid into the hole)          6 type    type and colour
  3 idea    the problem and the answer                               7 phones  three phone screens
  4 detail  the second interaction (video laid into the hole)"""
import html, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(HERE + "/../..")
sys.path.insert(0, ROOT + "/tools/build")
from web_cases import CASES
SRC, OUT = map(os.path.abspath, sys.argv[1:3]); os.makedirs(OUT, exist_ok=True)
FONTS = ROOT + "/assets/web-design/live/fonts/"
e = lambda s: html.escape(s.replace("'", "’"), quote=False)


def lum(h):
    v = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    v = [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in v]
    return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]


def ink(h):
    return "#0b0d12" if (lum(h) + .05) / .053 > 1.05 / (lum(h) + .05) else "#ffffff"


CSS = """*{box-sizing:border-box;margin:0}body{width:1600px;height:1200px;overflow:hidden;font-family:F,serif;font-weight:var(--w);background:var(--bg);color:var(--fg);position:relative;-webkit-font-smoothing:antialiased;%s}
.head{position:absolute;left:64px;right:64px;top:0;height:216px;display:flex;align-items:center;justify-content:space-between;gap:72px}
.head h1{font-size:104px;line-height:1;letter-spacing:-.035em;font-weight:var(--w);white-space:nowrap}
.head h2{font-size:58px;line-height:1.08;letter-spacing:-.025em;font-weight:var(--w);max-width:800px;text-wrap:balance}
.s{font-family:S;font-weight:450;font-size:27px;line-height:1.4;letter-spacing:-.005em}
.head .s{text-align:right}.head p.s{text-align:left;width:560px;flex:none;font-size:25px}
.screen{position:absolute;left:64px;top:216px;width:1472px;height:920px;border-radius:20px;overflow:hidden;background:#000}
.screen img{width:100%%;height:100%%;display:block}
.idea{position:absolute;inset:80px 64px 72px;display:flex;flex-direction:column;justify-content:space-between}
.idea h2{font-size:var(--big);line-height:1.04;letter-spacing:-.035em;font-weight:var(--w);text-wrap:balance}
.idea div{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:end}.idea h3{font-size:50px;line-height:1.14;letter-spacing:-.02em;font-weight:var(--w);text-wrap:balance}
.col{position:absolute;top:0;width:712px;height:1200px;overflow:hidden}.col img{width:712px;display:block;position:absolute;left:0}
.type h2{position:absolute;left:64px;right:64px;top:64px;font-size:var(--big);line-height:1.02;letter-spacing:-.04em;font-weight:var(--w);text-wrap:balance}
.notes{position:absolute;left:64px;right:64px;top:620px;display:grid;grid-template-columns:1fr 1fr;gap:64px}.notes b{display:block;font-family:F;font-weight:var(--w);font-size:38px;letter-spacing:-.02em;line-height:1.2;margin-bottom:10px}
.pal{position:absolute;left:0;right:0;bottom:0;height:350px;display:flex}.pal i{flex:1;font:450 23px/1 S;padding:28px 0 0 28px}.pal i:first-child{flex:2;padding-left:64px}
.ph{position:absolute;width:432px;height:914px;border-radius:52px;overflow:hidden;border:9px solid #0b0d12;background:#0b0d12;outline:1.5px solid color-mix(in srgb,var(--fg) 35%%,transparent)}.ph img{width:100%%;display:block;border-radius:43px}"""


def big(t, sizes):
    return next((s for n, s in sizes if len(t) <= n), sizes[-1][1])


def page(c, n, bg, fg, body, var=""):
    name, file, w = c["font"]
    st = f"font-stretch:{c['stretch']}%" if c.get("stretch") else ""
    rng = "400" if "serif-latin-400" in file else "200 900"
    face = f"@font-face{{font-family:F;src:url(file://{FONTS}{file}.woff2);font-weight:{rng};{'font-stretch:62% 125%' if 'wdth' in file else ''}}}@font-face{{font-family:S;src:url(file://{ROOT}/assets/fonts/schibsted-grotesk-latin-wght-normal.woff2);font-weight:400 900}}"
    open(f"{OUT}/{c['slug']}-{n}.html", "w").write(f"<!doctype html><meta charset=utf-8><style>{face}{CSS % st}</style><body style='--bg:{bg};--fg:{fg};--w:{w};{var}'>{body}")


for c in CASES:
    s = c["slug"]; still = lambda n: f"file://{SRC}/stills/{s}-{n}.png"
    pg = json.load(open(f"{SRC}/pages/{s}.json")) if os.path.exists(f"{SRC}/pages/{s}.json") else None
    page(c, "1-cover", c["f"], c["ft"], f"<div class=head><h1>{e(c['name'])}</h1><p class=s style='width:auto;text-align:right'>{e(c['field'])}<br>Website concept</p></div><div class=screen><img src='{still(1)}'></div>")
    page(c, "2-film", c["d"], c["dt"], f"<div class=head><h2>{e(c['filmt'])}</h2><p class=s>{e(c['film'])}</p></div>")
    page(c, "3-idea", c["p"], c["pt"], f"<div class=idea><h2>{e(c['prob'])}</h2><div><p class=s>Our approach</p><h3>{e(c['appr'])}</h3></div></div>", f"--big:{big(c['prob'], [(55, 156), (70, 138), (200, 124)])}px")
    page(c, "4-detail", c["f"], c["ft"], f"<div class=head><h2>{e(c['dett'])}</h2><p class=s>{e(c['det'])}</p></div>")
    if pg:
        k = 712 / 1440; need = 1200 / k; H = pg["H"]
        # the second column starts at a section, as close as possible to where the first one ends, and always fills the board
        starts = [y for y in pg["cuts"] if y <= H - need + 200 / k] or [H - need]  # it may start up to 200px down
        y2 = min(starts, key=lambda y: abs(y - need + 64 / k)); show = min(1200, y2 * k + 64)  # stop the first column there, so no section shows twice
        page(c, "5-page", c["f"], c["ft"], "".join(f"<div class=col style='left:{x}px;height:{h}px'><img src='file://{SRC}/pages/{s}.jpg' style='top:{-y * k + t}px'></div>" for x, y, t, h in [(64, 0, 64, show), (824, y2, max(0, 1200 - (H - y2) * k), 1200)]))
    pal = "".join(f"<i style='background:{h};color:{ink(h)}'>{h.upper()}</i>" for h in c["pal"])
    page(c, "6-type", c["p"], c["pt"], f"<div class=type><h2>{e(c['idea'])}</h2></div><div class='notes s'><p><b>{e(c['font'][0])}</b>{e(c['type'])}</p><p><b>Colour</b>{e(c['colour'])}</p></div><div class=pal>{pal}</div>", f"--big:{big(c['idea'], [(24, 220), (34, 190), (200, 160)]) if c['slug'] not in ('measurem', 'metari', 'nichem') else 156}px")
    page(c, "7-phones", c["d"], c["dt"], "".join(f"<div class=ph style='left:{x}px;top:{y}px'><img src='{still(m)}'></div>" for x, y, m in [(88, 200, "m1"), (584, 64, "m2"), (1080, 200, "m3")]))
print("boards written")
