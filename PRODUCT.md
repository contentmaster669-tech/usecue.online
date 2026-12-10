# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

UseCue is a store for Claude Code skills, built to grow into a catalog of many skills for different buyers.

- **Today:** creators who make Shorts, Reels and TikToks (the first skill, 3D Shorts Studio, makes 3D animated vertical videos; the demos are football/stat Shorts).
- **Next:** future skills may target companies and teams as well as creators. The store has to hold skills for very different jobs without looking like it belongs to one niche.
- Every buyer must already run (or be willing to set up) Claude Code. Many are not designers or 3D artists; some are not programmers.

Their job on the site: understand what a skill finishes for them, see real proof, trust the seller, and buy.

## Product Purpose

UseCue sells ready-to-install Claude Code skills that deliver a finished piece of work (for example a rendered video) instead of a draft. Success is a visitor who believes the output is real, understands the price and requirements, and buys through Gumroad.

## Positioning

Finished work, shown honestly. Each skill page leads with real output from the skill (the 3D Shorts demos were rendered by the skill itself, not mocked up), states the price plainly, and lists what the skill does not do before checkout. Independent seller, not affiliated with Anthropic.

## Operating Context

- Visitors arrive from social links (Instagram link-in-bio UTM on the Gumroad URL), search and AI answer engines; many on phones.
- Checkout happens on Gumroad (external link). Delivery: skill package (.zip), standalone skill file, setup guide.
- Site is static HTML/CSS/JS (homepage, `/skills/<name>/` pages, `/skills/` redirects to catalog). The live site also has a build step (minified CSS/JS, self-hosted fonts, JSON-LD); the local folder holds the editable source.

## Capabilities and Constraints

- 3D Shorts Studio: $29.99 one-time, lifetime use, no subscription. Script with fact-check step, automated 3D scenes and characters, code-generated original music and SFX, voice narration, word-level caption sync, character builder from a photo (colour/shape only, no face matching), Windows tested; macOS/Linux scripts untested on hardware; renders locally; needs Claude Code set up.
- Open placeholders the owner must fill: tracking snippets. No refund policy or license page is published; do not link to either until one exists.
- No testimonials exist yet. Do not invent reviews, customer counts, ratings or benchmarks.

## Brand Commitments

- Name: **UseCue** (usecue.online). The only fixed brand commitment; colour, type and logo treatment are open (owner said to decide).
- Creator credit: skills by Anas Abbas.
- Required disclaimers: not affiliated with or endorsed by Anthropic; demo videos are fan-made and not affiliated with any player, club or league.
- Voice: plain, direct, honest ("honest limits"), no hype.

## Evidence on Hand

- Three real rendered demo Shorts with posters: `landing-page/skills/3d-shorts-studio/videos/demo-stat-gap.mp4` (1:36), `demo-113-matches.mp4` (1:18), `demo-world-build.mp4` (0:36).
- OG images: `landing-page/img/og-image.jpg`, `landing-page/skills/3d-shorts-studio/og-image.jpg`.
- No testimonials, sales figures or press. State absences; do not fabricate.

## Product Principles

1. Proof before promise: real output leads every skill page.
2. Honesty sells: limits and requirements are visible before the buy button, not buried.
3. A catalog, not a one-off: every pattern must work for the next skill, whatever its audience.
4. One clear action per page: browse on the store, buy on a skill page.
