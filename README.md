# SENJU — VOID / Ω

An experimental personal portfolio built around a custom digital identity: deep obsidian, liquid chrome, cinematic motion, and a hand-drawn signature reveal.

## Direction

- **Identity:** SENJU — VOID / Ω
- **Domain target:** https://senju.runs-on.dev
- **Languages:** English (default) and Arabic (RTL)
- **Visual system:** Obsidian black, graphite, chrome and silver
- **Motion:** GSAP timelines, scroll-linked reveals, subtle parallax and pointer-aware details
- **Signature:** Custom inline SVG paths animated with native SVG stroke properties (no paid drawing plugin)

## Stack

- Astro
- TypeScript
- GSAP
- Static-first deployment, suitable for Cloudflare Pages

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Project status

The repository is being initialized. Content that has not yet been verified (biography, skills, social profiles, project metrics and screenshots) is intentionally kept out of the public-facing copy until supplied and checked.

## Deployment

Configure Cloudflare Pages to use:

- Build command: `npm run build`
- Output directory: `dist`
- Node.js: current supported LTS
