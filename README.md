# UseCue — usecue.online

Static site for UseCue: a catalog of Claude Code skills, each with its own page.
Plain HTML/CSS/JS, no build step. `vercel.json` serves the `site/` folder.

## Layout

| Path | What it is |
|---|---|
| `site/index.html` | Homepage and skill catalog |
| `site/css/shared.css` | Shared design system used by every page |
| `site/js/shared.js` | Shared behaviour: mobile menu, lazy videos, sound buttons, sticky Buy bar |
| `site/skills/3d-shorts-studio/` | 3D Shorts Studio page, its demo videos and preview image |
| `site/skills/index.html` | Sends `/skills/` to the catalog |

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
