"""Turn captured frames and screenshots into what the pages use. Run after capture.js:
  python3 tools/web-design/encode.py <frames dir> <stills dir> [slug ...]        (pip install imageio-ffmpeg pillow)
Writes assets/web-design/cases/<slug>/: film.mp4 and detail.mp4 (1280 wide), film-s.mp4 (640 wide, for the wheel and cards),
film.webp and detail.webp (posters), film-s.webp (800 wide, wheel texture), 1..5.webp (sections), m1..m3.webp (phone)."""
import glob, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import imageio_ffmpeg
from PIL import Image
OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "assets/web-design/cases"))
frames, stills, only = sys.argv[1], sys.argv[2], sys.argv[3:]


def film(job):
    src, out, w, crf = job
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error", "-framerate", "30", "-i", f"{src}/%04d.jpg", "-an", "-vf", f"scale={w}:-2:flags=lanczos",
                    "-c:v", "libx264", "-preset", "medium", "-crf", str(crf), "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], check=True)


jobs = []
for d in sorted(glob.glob(f"{frames}/*-*")):
    slug, kind = os.path.basename(d).rsplit("-", 1)
    if only and slug not in only:
        continue
    o = f"{OUT}/{slug}"; os.makedirs(o, exist_ok=True)
    jobs.append((d, f"{o}/{kind}.mp4", 1280, 25))
    if kind == "film":
        jobs.append((d, f"{o}/film-s.mp4", 640, 27))
    first = Image.open(f"{d}/0000.jpg"); first.save(f"{o}/{kind}.webp", quality=84, method=6)
    if kind == "film":
        first.resize((800, 500), Image.LANCZOS).save(f"{o}/film-s.webp", quality=82, method=6)  # wheel texture
with ThreadPoolExecutor(3) as ex:
    list(ex.map(film, jobs))
for f in sorted(glob.glob(f"{stills}/*.png")):
    slug, n = os.path.basename(f)[:-4].rsplit("-", 1)
    if only and slug not in only:
        continue
    os.makedirs(f"{OUT}/{slug}", exist_ok=True)
    Image.open(f).convert("RGB").save(f"{OUT}/{slug}/{n}.webp", quality=84, method=6)
print(len(jobs), "films")
