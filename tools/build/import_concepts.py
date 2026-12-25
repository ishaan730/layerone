"""Copy finished concept sites into this repo so the web design case studies can embed them live.

  python3 tools/build/import_concepts.py /path/to/preview-engine      (after `node build.js` there)

Each copy goes to web-design/live/<slug>/ and is changed in four ways:
  - the visitor-alert script is removed, so portfolio visitors never look like the company opening its preview
  - images, video and fonts are saved under assets/web-design/live/ instead of loading from the company's server
  - email, phone, WhatsApp and map links are switched off (a visitor could otherwise write to a company by mistake)
  - pages stay noindex, and the "Concept by Layer One" line stays visible
Not part of build_all.py: run it by hand when a concept changes.
"""
import hashlib, html as H, io, os, re, shutil, subprocess, sys
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SLUGS = ["lorikeet", "laronix", "measurem", "mainrose", "chargze", "plutas", "collamo", "earthen", "orbitaid", "case45",
         "nichem", "thermai", "capquest", "metari", "indices"]
MEDIA = "assets/web-design/live"
GUARD = ('<script>(function(){function off(e,h){if(!/^(mailto:|tel:|https:\\/\\/wa\\.me)/.test(h||""))return;e.preventDefault();e.stopImmediatePropagation();'
         'var t=document.getElementById("l1off")||document.body.appendChild(Object.assign(document.createElement("p"),{id:"l1off"}));'
         't.setAttribute("role","status");t.style.cssText="position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:99999;margin:0;padding:10px 16px;border-radius:8px;background:#0b0d12;color:#fff;font:15px/1.4 system-ui,sans-serif;max-width:90vw";'
         't.textContent="This is a concept, so contact links are switched off.";clearTimeout(t._t);t._t=setTimeout(function(){t.remove()},3200)}'
         'addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a)off(e,a.getAttribute("href"))},true)})();</script>')
EXT = re.compile(r"https://(?:static\.wixstatic\.com|measurem\.ai/|cdn\.shopify\.com|chargze\.com/wp-content|plutas\.ai/media|images\.unsplash\.com|cdn\.prod\.website-files\.com|www\.orbitaid\.com/assets|images\.pexels\.com)(?:\(\d+\)|[^\"'`()\s<>])+")


def fetch(url, slug):
    real = H.unescape(url)
    stem = hashlib.sha1(real.encode()).hexdigest()[:10]
    ext = ".mp4" if ".mp4" in real else ".webp"
    rel = f"{MEDIA}/{slug}/{stem}{ext}"
    out = os.path.join(ROOT, rel)
    if not os.path.exists(out):
        os.makedirs(os.path.dirname(out), exist_ok=True)
        data = subprocess.run(["curl", "-sSfL", "--max-time", "40", real], capture_output=True, check=True).stdout
        if ext == ".mp4":
            tmp = out + ".src.mp4"
            open(tmp, "wb").write(data)
            import imageio_ffmpeg  # pip install imageio-ffmpeg
            subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error", "-i", tmp, "-an", "-vf", "scale=1280:-2", "-c:v", "libx264",
                            "-crf", "27", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], check=True)
            os.remove(tmp)
        else:
            im = Image.open(io.BytesIO(data))
            im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
            im.thumbnail((2000, 2000), Image.LANCZOS)
            im.save(out, "WEBP", quality=82, method=6)
    return "/" + rel


def private(text):
    """No real inboxes or phone numbers in the embedded copies: they'd be harvested, and some are named people's."""
    text = re.sub(r"[A-Za-z0-9._+-]+@(?!example)[a-z0-9-]+(?:\.[a-z]{2,})+", "hello@example.com", text)
    text = re.sub(r"tel:\+?\d{8,}", "tel:0000000000", text)
    text = text.replace("1800 203 6616", "0000 000 000")
    return re.sub(r'"phone":"[^"]*"', '"phone":"+00 00000 00000"', text)


def convert(text, slug, page, src):
    if page:
        text = re.sub(r"<script>(?:(?!</script>)[\s\S])*ntfy\.sh(?:(?!</script>)[\s\S])*</script>", "", text)
        text = text.replace("</head>", ('' if "noindex" in text else '<meta name="robots" content="noindex,nofollow">') + GUARD + "</head>", 1)
    text = re.sub(r"(?<![\w])/p/([a-z0-9-]+)/", r"/web-design/live/\1/", text)
    for f in set(re.findall(r"/assets/f/([\w.-]+)", text)):
        dst = os.path.join(ROOT, MEDIA, "fonts", f)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy(os.path.join(src, "site/assets/f", f), dst)
    text = text.replace("/assets/f/", f"/{MEDIA}/fonts/")
    text = re.sub(r'<link rel="preconnect"[^>]*>', "", text)
    if "V.px=" in text:  # generated sites look photos up by Pexels id
        for i in set(re.findall(r'"(?:img|story|lab|plant)":"(\d{5,})"', text)):
            url = f"https://images.pexels.com/photos/{i}/pexels-photo-{i}.jpeg?auto=compress&cs=tinysrgb&w=1600"
            os.replace(os.path.join(ROOT, fetch(url, slug)[1:]), os.path.join(ROOT, MEDIA, slug, f"{i}.webp"))
        text = re.sub(r"`https://images\.pexels\.com/.*?:''\}`", lambda m: f"`/{MEDIA}/{slug}/${{id}}.webp`", text, count=1)
    text = EXT.sub(lambda m: fetch(m.group(0), slug), text)
    text = private(text)
    if "ntfy" in text:
        raise SystemExit(f"{slug}: visitor-alert script still present, not writing")
    return text


if __name__ == "__main__":
    src = os.path.abspath(sys.argv[1])
    for s in sys.argv[2:] or SLUGS:
        base = os.path.join(src, "site/p", s)
        for d, _, fs in os.walk(base):
            for f in fs:
                rel = os.path.relpath(os.path.join(d, f), base)
                out = os.path.join(ROOT, "web-design/live", s, rel)
                os.makedirs(os.path.dirname(out), exist_ok=True)
                t = convert(open(os.path.join(d, f)).read(), s, f.endswith(".html"), src)
                open(out, "w").write(t)
        print("imported", s)
