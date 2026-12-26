"""Lays each captured film into its board: python3 tools/contra/films.py <frames dir> <png dir> <out dir> [slug-film ...]
Frames come from tools/web-design/capture.js run at deviceScaleFactor 1.5. 1600 x 1200, 30fps, H.264."""
import glob, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw
frames, png, out = sys.argv[1:4]; only = sys.argv[4:]; os.makedirs(out, exist_ok=True)
m = Image.new("L", (1472 * 4, 920 * 4), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 1472 * 4 - 1, 920 * 4 - 1), 80, fill=255)
mask = f"{out}/.mask.png"; m.resize((1472, 920), Image.LANCZOS).save(mask)


def go(d):
    slug, kind = os.path.basename(d).rsplit("-", 1); n = {"film": "2-film", "detail": "4-detail"}[kind]
    t = f"{len(glob.glob(d + '/*.jpg')) / 30:.3f}"  # the stills loop forever, so every input needs an end
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-framerate", "30", "-t", t, "-i", f"{png}/{slug}-{n}.png", "-framerate", "30", "-i", f"{d}/%04d.jpg", "-loop", "1", "-framerate", "30", "-t", t, "-i", mask,
                    "-filter_complex", "[0]scale=1600:1200:flags=lanczos,format=rgb24[b];[1]scale=1472:920:flags=lanczos,format=rgb24[f];[2]format=gray[m];[f][m]alphamerge[r];[b][r]overlay=64:216:shortest=1:format=rgb,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[v]",
                    "-map", "[v]", "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-threads", "2", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", f"{out}/{slug}-{n}.mp4"], check=True)
    return f"{slug}-{n}"


todo = [d for d in sorted(glob.glob(f"{frames}/*-*")) if not only or os.path.basename(d) in only]
with ThreadPoolExecutor(2) as ex:
    for r in ex.map(go, todo): print(r, flush=True)
