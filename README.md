# Layer One website

The website for Layer One, a design systems studio. Plain static HTML, CSS and JavaScript: no framework, no runtime dependencies, deployed on Vercel from the repo root.

## Pages

Direction for every page lives in `.claude/skills/layer-one-site/SKILL.md` (Hex analysis, palette, offer, voice, honesty rules). Read it before changing anything.

| Page | What it is |
|---|---|
| `index.html` | Home: statement, hero reel video, logos, work, experience, offer, rules, writing |
| `work.html` | All work |
| `work/cars24-*.html` | Four interactive case studies (including internal tools) |
| `work/jpmc-*.html`, `work/ibm-design-systems.html` | Short project pages |
| `experience.html` (`/experience`) | Experience: CARS24, IBM, JPMorgan Chase |
| `studio.html` | About the studio and founder |
| `pricing.html` | Pricing (`services.html` redirects here) |
| `lab.html` | Free tools: palette, contrast, type scale, spacing, token name linter, request backlog, export kit |
| `writing.html` (`/writing`), `writing/*.html`, `writing/topics/*.html` | Writing library: hub (series, topics, archive), 71 articles and 7 topic pages (including the AI-ready design systems course at `/writing/topics/ai-ready-design-systems`), built by `tools/build/writing.py`; article bodies in `tools/build/content/writing/`, covers by `tools/covers/writing_art.py` |
| `web-design.html` (`/web-design`), `web-design/<slug>.html` | The separate web design service and its fifteen case studies, built by `tools/build/web_design.py` and `web_case_pages.py` from `web_cases.py`, with `assets/web-design.css` and `.js`. Embedded working sites: `web-design/live/` (`tools/build/import_concepts.py`). Films and screens: `tools/web-design/` |
| `404.html`, `sitemap.xml`, `robots.txt` | Not-found page with the best work, sitemap, robots (built by `extras.py`) |
| `contact.html` | Project enquiry (validated form that opens an email draft) |

## Assets

```
assets/
├── site.css        all styles; tokens layered primitive → semantic; dark listing pages, light case studies
├── site.js         menu, hero reel controls, case study modules, pricing toggle and plan finder, Lab tools, contact form
├── video/          hero reel (webm, mp4) and poster
├── logos/          CARS24, IBM, JPMorgan Chase tiles
├── fonts/          Schibsted Grotesk and JetBrains Mono, self-hosted (SIL Open Font License)
├── favicon.svg
├── studio/         founder portrait
├── work/           case study images, grouped by case study
└── images/         older images (logo, blog art, previous work thumbnails)
```

## Editing

- **Copy:** edit the HTML directly, or edit the generator (below) and rebuild.
- **Colours, type, spacing:** primitives and semantic tokens are at the top of `assets/site.css`. Dark mode overrides the semantic layer only.
- **Projects:** titles, colours, covers and blurbs come from `PROJECTS` in `tools/build/common.py`.

## Adding a case study

The pages are generated once by small Python scripts in `tools/build/` so that the header, footer and case study layout stay identical everywhere. The output is plain HTML, so the site still deploys with no build step.

1. Put the images in `assets/work/<name>/` (around 1800px wide, JPEG).
2. Add an entry to `PROJECTS` in `tools/build/common.py`. With `case=False` it gets a short project page automatically; for a full case study set `case=True`, copy `tools/build/cs_tokens.py` to `cs_<name>.py`, add its slug to `KEY` in `cs.py` and add the script to `build_all.py`.
3. Run:

```bash
pip install pillow
python3 tools/build/build_all.py
```

The article text lives in `tools/build/content/`.

## Re-rendering the hero video and covers

With the site served on port 8765 (`python3 tools/serve.py`):

```bash
python3 tools/video/render.py      # assets/video/hero-reel.mp4, .webm and poster (needs ffmpeg + playwright)
python3 tools/covers/render.py     # illustrated covers for IBM and JPMorgan Chase projects
python3 tools/covers/blog_art.py   # writing covers in assets/images/blog (set CHROMIUM=/path/to/chrome to use a specific browser)
```

## Run it locally

```bash
python3 tools/serve.py
# open http://localhost:8765
```

`tools/serve.py` serves the same clean URLs as production (`/work/cars24-lego`, `/experience`), redirects old `.html` links and shows `404.html` for unknown paths.

## Speed and URLs

- **Clean URLs:** `vercel.json` turns on `cleanUrls`, redirects the old addresses (`/clients`, `/blog`, `/services`, any `.html`) and sets long cache headers for versioned CSS, JS, fonts and video.
- **Build-time optimisation (`tools/build/optimize.py`, run by `write()` on every page):**
  - links are rewritten to root-relative clean paths;
  - every image wider than 700px gets WebP copies (`name.w480/800/1200/1800.webp`) and a `srcset`;
  - each page gets a canonical URL, Open Graph and Twitter tags, and speculation rules (Chromium prerenders a page when you hover a link to it).
- **Runtime (`assets/site.js`):**
  - images inside carousels, tabs, galleries and phone strips are preloaded when the component comes near the screen;
  - browsers without speculation rules prefetch a page on hover;
  - the hero video starts after the page has loaded.
- **Page transitions:** a short cross-fade between pages via `@view-transition` in `assets/site.css`.
- **Share card:** `assets/og/layer-one.jpg` (1200 × 630), drawn in `tools/covers/og.html` and rendered with `node tools/covers/render_og.js`.

`tools/` and this README are excluded from the deployment by `.vercelignore`.

## SEO

What's built in, and what has to happen outside the code. Background: the November 2026 SEO audit.

**In the code**

- **One domain setting.** Every absolute URL (canonical, `og:image`, JSON-LD, sitemap) comes from `SITE` in `tools/build/optimize.py`, which reads `LAYERONE_SITE` if set.
- **Titles and descriptions use what buyers search for.** Core pages say "design system agency", "consultancy", "services", "audit". Keep titles under about 60 characters and descriptions under 160. Case study search titles live in `SEO` in `tools/build/common.py`.
- **Service pages.** `/services` plus one page per service (`tools/build/services.py`), each with Service, FAQPage and BreadcrumbList data. Prices must match `pricing.py`. Articles end with a link to the service that matches their topic (`TOPIC_SERVICE` in `writing.py`).
- **Structured data.** The home page carries the full ProfessionalService (address in Bengaluru, `areaServed` listing target markets, offer catalogue) and WebSite. Every other page references the organisation. Case studies get CreativeWork and breadcrumbs, studio gets the founder as a Person, pricing gets FAQPage and OfferCatalog (`page_ld()` in `optimize.py`).
- **Bangalore is the base, not the boundary.** Copy says "based in Bangalore, India, working with product teams worldwide". Studio has a time-zone section (`#worldwide`). Don't create one page per country: Google treats those as doorway pages.
- **Sitemap dates are real.** `lastmod` is the date a page's content last changed, tracked in `tools/build/lastmod.json` (commit it). No `<priority>`.

**Moving off `.co.in` (recommended if global clients are the goal)**

A country-code domain tells Google the site is for India. To move to a generic domain (`.com`, `.studio`, `.design`):

1. Register the domain and add it to the Vercel project.
2. Set `SITE` in `tools/build/optimize.py` to the new origin and rebuild, so canonicals, structured data and the sitemap use it.
3. In Vercel, permanently redirect every `www.layerone.co.in/*` path to the same path on the new domain (one-to-one, not to the home page).
4. Verify both domains in Google Search Console and use **Change of address**. Submit the new sitemap. Do the same in Bing Webmaster Tools.
5. Update the LinkedIn, X and Medium profile links, directory listings and email signatures. Expect a few weeks of fluctuation.

**Outside the code (do these by hand)**

- Google Search Console and Bing Webmaster Tools: verify, submit `sitemap.xml`, and review queries monthly.
- Google Business Profile as a service-area business in Bengaluru.
- Profiles on Clutch, GoodFirms, DesignRush and Sortlist, with the same name, description and links everywhere.
- Pitch "best design system agencies" round-ups, design system newsletters and podcasts, using the Lab tools and the AI-ready course as the hook.
- Republish articles on Medium with a canonical link to the original on this site.
- Publish the first studio client case studies and add real testimonials when they exist.
