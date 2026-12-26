# Contra kit

Fifteen case studies for the Contra profile, made from the concepts in `web-design/`. `kit/` holds the words (generated: edit `tools/build/web_cases.py`, not these). Images and films are not in git; rebuild them:

1. `python3 tools/serve.py`
2. Films and stills: `tools/web-design/capture.js` (`film`, `detail`, `stills`), with `deviceScaleFactor` 1.5 for films and 2 for stills. Put films in `<captures>/cap`, stills in `<captures>/stills`.
3. `node tools/contra/pages.js <captures>/pages <slug...>`
4. `python3 tools/contra/boards.py <captures> <html>`, then `node tools/contra/render.js <html> <png>` (prints any overflow)
5. `python3 tools/contra/films.py <captures>/cap <png> <mp4>` (needs ffmpeg)
6. `python3 tools/contra/copy.py <kit>`

Every project says it's a concept and that the company isn't a client. Keep it that way. Publishing steps: `kit/PUBLISH.md`.
