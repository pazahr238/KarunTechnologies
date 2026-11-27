# Karun Technologies Inc. — Website

A fast, animated marketing site for **Karun Technologies Inc.** built with
[Astro](https://astro.build) and shipped as static HTML.

> Your technology development partner and enabler — from concept design and
> prototype fabrication through modeling, testing, field demonstration and
> leverage fundraising.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Astro 5 (static output, zero runtime framework) |
| Styling | Scoped component CSS + one design-token stylesheet |
| Fonts | Self-hosted Sora (display) + Inter (body) — variable WOFF2, preloaded |
| Images | `astro:assets` → responsive WebP at build time via sharp |
| JS | ~4.5 KB inline vanilla JS; no client framework, no JS bundle |
| Motion | CSS transitions/animations + `IntersectionObserver` reveals |

## Colour system

The palette is derived from the blue in the Karun logo (`#0070C0`):

| Token | Value | Use |
| --- | --- | --- |
| `--brand` | `#0070C0` | Primary actions, accents |
| `--brand-600` / `--brand-700` | `#005da1` / `#03497c` | Hover states, deep bands |
| `--brand-300` | `#4aa8e8` | Gradients, dark-surface accents |
| `--brand-50` | `#eef7fe` | Tints, chips, icon backgrounds |
| `--ink-900` → `--ink-400` | `#071b2c` … `#5a7185` | Type hierarchy |
| `--surface` / `--surface-alt` | `#ffffff` / `#f5f9fd` | Page ground |

## Commands

```bash
npm install       # install dependencies
npm run dev       # dev server on 0.0.0.0:4321
npm run build     # static build to ./dist
npm run preview   # preview the production build
```

## Structure

```
src/
├── assets/                 # source images (optimized at build time)
├── components/
│   ├── Header.astro        # sticky nav, scroll progress, scroll-spy, mobile menu
│   ├── Hero.astro          # headline, TRL track, floating cards, stat bar
│   ├── About.astro         # company intro + capability marquee
│   ├── Services.astro      # six service cards (pointer-tracked glow)
│   ├── Process.astro       # TRL timeline
│   ├── Why.astro           # differentiators
│   ├── CtaBand.astro       # gradient call-to-action panel
│   └── Footer.astro        # sitemap, contact addresses
├── layouts/BaseLayout.astro  # SEO, OG tags, JSON-LD, reveal/scroll scripts
├── pages/
│   ├── index.astro         # single-page site
│   └── thank-you.astro     # post-submission confirmation
└── styles/global.css       # tokens, reset, buttons, utilities
```

## Accessibility & performance notes

- Semantic landmarks, skip link, visible focus rings, `aria-expanded` menu toggle.
- All motion respects `prefers-reduced-motion`.
- Hero image is `fetchpriority="high"` and preloaded via `astro:assets`; everything
  below the fold lazy-loads as responsive WebP.
- Form validates client-side with inline, announced errors.

## Contact form

The intake form posts to `/thank-you` and includes `data-netlify="true"`, so it
works out of the box on Netlify. On other static hosts it gracefully falls back
to opening the visitor's mail client with the message pre-filled for
`info@karuntechnologies.com`. To wire up another backend (Formspree, Resend, a
serverless function), change the `action` in `src/components/Contact.astro`.

## Contact

- info@karuntechnologies.com
- vandad.talimi@karuntechnologies.com
- ali.pazahr@karuntechnologies.com
- careers@karuntechnologies.com
