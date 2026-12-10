# UseCue — usecue.online

Static site for UseCue: a catalog of Claude Code skills, each with its own page.
Plain static HTML/CSS/JS. `vercel.json` serves the `site/` folder; there is no server code.

## Layout

| Path | What it is |
|---|---|
| `site/index.html` | Homepage and skill catalog |
| `site/skills/3d-shorts-studio/` | 3D Shorts Studio page, its videos and preview image |
| `site/skills/index.html` | Sends `/skills/` to the catalog (not indexed) |
| `site/css/shared.min.css`, `site/js/shared.min.js` | Minified shared styles and behaviour (generated) |
| `src/shared.css`, `src/shared.js` | Readable sources for the two files above |
| `tools/build.mjs` | Minifies `src/` into `site/` and stamps cache-busting hashes |
| `PRODUCT.md`, `DESIGN.md` | Product truth and the "Product pack" design system (colours, type, components) |

## Editing styles or scripts

Edit `src/shared.css` or `src/shared.js`, then run `node tools/build.mjs`. It writes the
minified `site/css/shared.min.css` and `site/js/shared.min.js` and updates the `?v=` hash in
every page, so browsers fetch the new version. Never edit the `.min` files by hand.

## Videos and caching

`vercel.json` caches everything under `videos/` for a year. To change a video, save it
under a **new file name** and update the page; replacing a file under the same name will
not reach returning visitors. Each demo has a short muted `teaser-*.mp4` that loops on the
page; the full `demo-*.mp4` with sound loads only when a visitor taps "Sound on".

## SEO files

`site/sitemap.xml` and `site/robots.txt`. When you add a skill page, add it to the
sitemap and to the `ItemList` structured data on the homepage.

## Add a skill

1. Copy `site/skills/3d-shorts-studio/` to `site/skills/<new-skill>/` and replace its content.
2. In `site/index.html`, copy the block marked `SKILL CARD` and point it at the new folder.

## Before launch

Fill in the placeholders in the HTML: Meta Pixel and GA snippets, the Gumroad link on
every Buy button, `#LICENSE_TERMS_URL`, and `[REFUND_POLICY_TEXT]`.

## Preview locally

```bash
cd site
python -m http.server 8080
# open http://127.0.0.1:8080
```
