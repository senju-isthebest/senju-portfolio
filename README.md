# SENJU — VOID / Ω

An experimental, bilingual personal portfolio built around a custom digital identity: deep obsidian, graphite, liquid chrome, cinematic motion, and a hand-drawn signature reveal.

**Live site:** https://senju.runs-on.dev/

## Direction

- **Identity:** SENJU — VOID / Ω
- **Languages:** English and Arabic with RTL layout support
- **Visual system:** Obsidian black, graphite, chrome and silver
- **Motion:** GSAP timelines, scroll-linked reveals, subtle parallax and pointer-aware details
- **Signature:** Custom inline SVG signature animated with native SVG stroke properties
- **Deployment target:** Cloudflare Pages, static-first

## Stack

- Astro 7
- TypeScript
- GSAP
- Browser-native APIs for local storage, service workers, canvas and accessible interactions

## Features

- Personal identity, project case studies, capabilities, technology stack and contact sections.
- Interactive project explorer, public GitHub repository intelligence, project constellation, developer DNA and skill tree.
- Searchable Ω Systems Hub containing 60 named system concepts consolidated into shared workspaces: reflection, project comparison, timelines, local archive, idea canvas, logic challenges, project/technology graph, navigation paths, cancellable discovery tour, searchable command deck, user-selected context modes, layered project display, deterministic procedural visual field and illustrative architecture starter.
- Local-first notes, identity snapshots, idea-canvas connections, structured engineering decision and project-impact evidence logs, searchable chronological memory reconstruction, and versioned JSON backup/restore. These records remain in the current browser unless the user exports them.
- English/Arabic interface, RTL-aware components, keyboard navigation, touch controls and reduced-motion support.
- PWA manifest, install prompt where supported, cached shell and bilingual offline fallback.

The 60-entry hub is a catalogue of named systems, not a claim that it contains 60 independent engines. Related concepts intentionally share reusable implementations. Project relationships are derived from documented portfolio data; shared technology labels do not prove compatibility, architecture dependency or live service health.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run check
npm run build
node --test tests/*.test.mjs
npm audit --audit-level=moderate
```

Preview the production build locally:

```bash
npm run preview
```

## Privacy and data

- No remote AI service or hidden identity profiling is used by the Ω reflection and archive workspaces.
- Local archive, canvas, navigation routes and preferences use browser storage.
- Exported JSON backups are user-controlled files. Import validates known structures and asks before replacing existing local data.
- Public repository information is sourced from GitHub where the live explorer is enabled; portfolio-authored project statuses are labelled as documented records, not uptime checks.

## Project status

The portfolio is under active development. CI verifies TypeScript/Astro diagnostics, production build, regression tests and dependency advisories. Browser/device QA, real offline reload checks, install behavior across browsers, external social-card rendering and cross-browser verification remain separate acceptance tasks.

Content that has not been verified (biography, credentials, social profiles, project metrics and screenshots) is intentionally kept out of public-facing copy until supplied and checked.

## Deployment

Cloudflare Pages configuration:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node.js:** current supported LTS
