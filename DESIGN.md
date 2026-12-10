---
name: UseCue
description: Claude Code skills sold as printed product packs
colors:
  pack-orange: "#ff5a1f"
  ink: "#111111"
  ink-soft: "#3d3d3a"
  pack-ink-soft: "#3a1608"
  carton-white: "#ffffff"
  shelf-grey: "#dcdfe1"
  kraft: "#c9b089"
  kraft-ink: "#2e2416"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3.4rem, 19vw, 9.5rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 62"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 7vw, 3.75rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 75"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 850
    lineHeight: 1.05
    fontVariation: "'wdth' 85"
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 800
    letterSpacing: "0.04em"
rounded:
  print: "4px"
  tag: "6px"
  window: "22px"
  sticker: "50%"
spacing:
  gutter-sm: "16px"
  gutter: "24px"
  section: "96px"
  section-sm: "64px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.carton-white}"
    rounded: "{rounded.print}"
    padding: "0.85em 1.35em"
    height: "48px"
  price-sticker:
    backgroundColor: "{colors.carton-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sticker}"
    size: "132px"
  facts-panel:
    backgroundColor: "{colors.carton-white}"
    textColor: "{colors.ink}"
    padding: "20px 24px"
  pack-front:
    backgroundColor: "{colors.pack-orange}"
    textColor: "{colors.ink}"
    padding: "22px 34px 30px"
---

# Design System: UseCue

## Overview
**Creative North Star: "The Product Pack"**

Every UseCue skill is sold as if it were a real boxed product on a shop shelf. Its page is the carton: a front panel printed in the skill's own line colour, with the real output playing in a die-cut window, and a side panel carrying a black-on-white Skill Facts label that states the price, what's included, the requirements and what the skill does not do. The store is the shelf those cartons stand on.

The system refuses the AI-tool default of near-black pages with a glowing accent, gradient text and floating phone mockups. Honesty is part of the print: limits are set at the same weight as features.

**Key Characteristics:**
- One saturated line colour per skill, used as whole fields, never as scattered accents.
- Black ink only for type and rules; facts panels stay pure black on white.
- Condensed black Archivo for product names; normal-width Archivo for reading.
- Real output in die-cut windows; price as a round sticker that is the buy action.

## Colors
A packaging palette: white board, one line colour per product, one black ink.

### Primary
- **Pack Orange** (#ff5a1f): line colour of 3D Shorts Studio. Fills its carton front, its demo band and the closing field. Each future skill gets its own line colour through the `--pack` custom property.

### Neutral
- **Ink** (#111111): all type on white and on the line colour, all rules, primary buttons.
- **Ink Soft** (#3d3d3a): secondary text on white and on the shelf.
- **Pack Ink Soft** (#3a1608): secondary text printed on the orange field.
- **Carton White** (#ffffff): facts panels, board sections, stickers, price tag.
- **Shelf Grey** (#dcdfe1): the page ground, the wall the packs stand against.
- **Kraft** (#c9b089) with **Kraft Ink** (#2e2416): unprinted board for a skill not released yet, with dashed dielines.

### Named Rules
**The Line Colour Rule.** A skill's colour covers whole regions (front panel, demo band, close) or nothing; never a thin accent on a neutral layout.
**The Black Facts Rule.** The facts panel, warnings and price tag carry no colour at all.

## Typography
**Font:** Archivo (self-hosted variable font, `wdth` 62–125, `wght` 100–900). Width does the work a second family would: condensed 62% for product names, 72–75% for section headings, 85–90% for titles, 100% for body.

### Hierarchy
- **Display** (900, 62% width, uppercase, line-height 0.86): product names, store headline, closing line.
- **Headline** (900, 75% width, clamp(2rem, 7vw, 3.75rem)): section questions.
- **Title** (800–850, 85% width, ~1.2rem): step, feature and FAQ titles.
- **Body** (400, 16px phone / 17px desktop, line-height 1.55, max ~62ch).
- **Label** (800, 0.78rem, 0.04em tracking, uppercase): pack code strips and legal lines, always below the name they belong to.

## Layout
Mobile-first. Container `min(1280px, 100% - 2 × gutter)`, gutter 16px (24px from 600px). Sections 64px, 96px from 768px. Breakpoints 600 / 768 / 960 / 1280. At 960px the skill page becomes one carton: front panel 1.75fr beside a facts panel min 330px. The store shows a wide pack plus a narrow unprinted pack on one shelf, closed by a white shelf rail with a 12px black top bar.

## Elevation & Depth
Flat print, with physical lift for objects only.
- **Lift** (`0 28px 40px -26px rgba(17,17,17,.55), 0 2px 4px rgba(17,17,17,.12)`): cartons, price tag, hovered buttons.
- **Sticker** (`0 10px 18px -8px rgba(17,17,17,.45)`): the price sticker; it rises on hover.

**The Objects Lift Rule.** Only things that exist as physical objects (packs, stickers, tags) cast shadows; sections and panels never do.

## Shapes
Square print edges with small 4px radii for buttons; 22px rounded die-cut windows with a 4px black outline; round stickers; a price tag with a punched hole. Rules come in four weights: 12px bar, 6px thick rule, 3px rule, 1.5px hairline.

## Components
- **Pack front:** line-colour field; product name, claim, lead, CTA row, Directions block, and a code strip at the bottom (`UC-01 · …`).
- **Die-cut window:** 9:16 video, 22px radius, 4px ink outline, Sound tab (white, 2px ink border) at bottom-right; toggles to ink fill when on.
- **Price sticker:** white circle, 3px ink border, rotated −9°, condensed price; lifts and straightens on hover, presses down on active; slaps on with a single entrance animation.
- **Skill Facts panel:** title over a 12px bar; rows separated by hairlines, heavy rows by 6px rules; a "Does not" list with X icons; full-width ink button.
- **Buttons:** ink fill, white text, 3px ink border, 4px radius, ≥48px tall; hover lifts 2px with the Lift shadow. A line variant inverts on hover.
- **Warning panel:** 6px ink frame, black header bar holding the heading, triangle icons per limit.
- **Price tag:** white tag with punched hole, condensed price, check list, full-width buy button.
- **Unprinted pack:** kraft board with dashed dieline and code strip, for skills in the works.

## Do's and Don'ts
### Do:
- **Do** give each new skill its own line colour by setting `--pack` on its page and its shelf pack.
- **Do** keep the shelf pack identical to the front panel of its page.
- **Do** print what a skill does not do at the same weight as what it does.
- **Do** show real output in a die-cut window, labelled "Real output · not a mockup", only when it is real.
### Don't:
- **Don't** put a label or kicker above a heading; pack codes go below the name.
- **Don't** use gradient text, glows, glass or colour on the facts panel.
- **Don't** use emoji or text glyphs as icons; draw SVG at a 2.4 stroke.
- **Don't** invent reviews, ratings or sales figures; leave placeholders visibly marked.
