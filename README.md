# MAD Kings — website

The marketing site for **MAD Kings**, a technical GTM studio: a fast, static,
passive-inbound site that positions the studio, routes visitors to one of two CTAs,
and compounds SEO through a growing library of writing.

- **Live:** `https://www.madkings.com`
- **Stack:** Astro 6 (static) · React 19 (interactive islands only) · Tailwind v4 (`@theme` tokens) · Content Collections · GitHub Pages

---

## What's on the site

Seven core pages plus the writing library. Each page targets one search intent and
routes to either the soft CTA (download the Growth Marketing Canvas) or the hard CTA
(the qualifying contact form).

| Route | Page | What it does |
|---|---|---|
| `/` | **Home** | Position, differentiate, route to a CTA. Hero, the problem, three offers, the AAARRR + ownership differentiator, proof, Canvas CTA. |
| `/services` | **Services** | The three productised offers in full: GTM Audit & Roadmap, GTM Stack Deployment, Fractional GTM Lead. |
| `/approach` | **Approach** | The thesis: the Canvas, the full AAARRR funnel, own-your-stack, the un-puffy AI take, sovereignty, and the heritage. |
| `/stack` | **The Open GTM Stack** | Cornerstone page. The interactive schematic mapping each open tool to the rented one it replaces. Carries `FAQPage` schema. |
| `/work` | **Work** | Track record, the client logo strip, and the Decathlon teardown as the free sample. |
| `/writing` | **Writing** | Index of posts, newest first, with archive posts grouped separately. |
| `/contact` | **Contact** | The qualifying intake form (`mailto:`-based) + direct contact and socials. |
| `/terms` | **Terms & Privacy** | Plain-English terms + GDPR-aware privacy. Links the binding *Conditions générales* PDF. |
| `/404` | **Not found** | In-voice 404 ("This page went to market and never came back."). |

### The writing library

Five posts live in `src/content/writing/`:

- **MAD Kings is back** — the re-emergence post (the launch article).
- **The Decathlon teardown** *(archive, 2019)* — the full €140M growth-machine analysis, 55 recovered images.
- **Growth marketing vs digital marketing** *(archive, 2018)* — the FormyFit full-funnel case, with the real +513% / +264% results.
- **A beginner's guide to growth hacking** *(archive, 2017)* — evergreen intro, with the original charts and workshop photo.
- **Growth Campfire #1** *(archive, 2017)* — the meetup recap (Uber, Menu Next Door, Sortlist, Elium), with event photos.

Archive posts show a "from the archive — written in {year}, still true" banner, driven
by the `archive` / `archiveYear` frontmatter.

---

## Brand & identity

- **Logo:** the real MAD Kings mark — the low-poly **lion + "MAD Kings" wordmark** lockup
  (`src/assets/mk-logo-horizontal.png`, from the presskit). Favicon is the real lion mark (cropped from the presskit), on a rounded ink tile.
- **Header:** white, ink text, orange accents — the orange lion reads cleanly. Mobile drawer stays dark.
- **Tone:** **light-dominant** — heroes and most sections are warm bone/paper; ink (`#181410`) is
  used only as occasional accent blocks (some closing CTAs, the Canvas panel, the footer) for rhythm.
- **Type:** **Sansation** (the actual brand/logo font, self-hosted) for display headings; Hanken
  Grotesk for body; JetBrains Mono for data — tool names, costs, AAARRR markers, labels.
- **Palette & tokens:** in `@theme` in [`src/styles/global.css`](src/styles/global.css). Warm ink
  (never pure black), warm bone, the heritage orange (`#ff4f0f`) as the **action/ownership** accent,
  and a slate-blue "blueprint" line. Orange *text* on light backgrounds uses a darker burnt-orange
  (`--accent-text`, WCAG AA) that flips automatically per section.
- **Fonts** are self-hosted via `@fontsource` — no Google Fonts CDN (GDPR + performance).
- **Contact:** email + social links (LinkedIn, X, Facebook, Instagram); Brussels base, "across Europe."
  No phone numbers.

---

## Project layout

```
src/
├── assets/          Logo lockups, JC headshot, client logos — optimised to WebP at build
├── components/      Nav, Footer, Seo, Logo, Eyebrow, Button, ServiceCard, CanvasCTA,
│                    FunnelAAARRR, FounderNote, LogoStrip + React islands
│                    (MobileNav, ContactForm, StackSchematic)
├── content/writing/ The blog posts — one markdown file = one post
├── content.config.ts  Writing collection schema
├── layouts/         BaseLayout.astro — <head>, Umami, Seo, Nav, Footer, skip-link, slot
├── lib/site.ts      Single source of truth: name, email, location, nav, socials, legal, URLs
├── pages/           index, services, approach, stack, work, contact, terms, 404, writing/*
└── styles/global.css   Tailwind import + @theme design tokens
public/
├── blog/<post>/     Pre-optimised WebP images for posts
├── legal/           The Conditions générales PDF
├── og/default.png   Social card (1200×630)
└── CNAME · .nojekyll · robots.txt · favicon.svg
```

---

## Run & build

```bash
npm install
npm run dev        # http://localhost:4321
```

| Script | Does |
|---|---|
| `npm run dev` | Dev server with HMR (`--host`, reachable from outside the dev container on port 4321) |
| `npm run build` | `astro check` (type-check) + `astro build` → static site in `dist/` |
| `npm run preview` | Serve the built `dist/` locally (also `--host`) |

**Node 24+** (matches the dev container and CI). `package-lock.json` is committed — use
`npm ci` for reproducible installs. The dev/preview servers bind to `0.0.0.0` so the
forwarded port 4321 is reachable from the host.

---

## Editing content

### Add or edit a page

Pages are `.astro` files in `src/pages/`. Copy is written inline. Shared facts (email,
socials, legal, nav) live once in `src/lib/site.ts` — change them there and they update
everywhere.

### Add a blog post

Drop a markdown file in `src/content/writing/`:

```yaml
---
title: "Your title"
date: 2026-06-09
description: "One-line meta description (used for SEO + the index)."
archive: false        # true => shows the "from the archive" banner
archiveYear: 2019     # archive posts only; drives the banner year
draft: false          # true => excluded from the index and build
author: "JC"
---
```

The slug comes from the filename. `/writing` lists non-draft posts newest-first; archive
posts are grouped separately. `Article` JSON-LD is emitted automatically.

**Images in posts:** put them in `public/blog/<post>/` and reference with a plain absolute
path — `![alt](/blog/<post>/01.webp)`. Pre-optimise to WebP before committing. Prose images
are auto-styled (bordered, rounded) by `.prose img` in `global.css`.

### The contact form

Zero-backend: it composes a pre-filled email (subject + all answers) and opens the visitor's
mail client to `hello@madkings.com`. No endpoint, no secrets — it works the moment the site
is deployed. The qualifying questions still do the screening (they end up in the email body),
and a honeypot field adds basic bot resistance. To move to a hosted backend later, swap the
`handleSubmit` in [`src/components/ContactForm.tsx`](src/components/ContactForm.tsx) — the
form fields and styling stay.

### The social card

`public/og/default.png` (1200×630). Regenerate with `node scripts/generate-og.mjs` if the
logo, palette, or tagline change.

---

## SEO

- Per-page title, description, canonical, Open Graph + Twitter card via `src/components/Seo.astro`.
- JSON-LD: `Organization` + `LocalBusiness` site-wide, `Article` on posts, `FAQPage` on `/stack`.
- `@astrojs/sitemap` generates `/sitemap-index.xml`; `robots.txt` references it.
- Old URLs **301** to their new equivalents via the `redirects` map in `astro.config.mjs`
  (populated from the live sitemap — preserving the residual SEO that already produces leads).
- Privacy-first analytics: **Umami** (cookieless), loaded once in `BaseLayout.astro`.

---

## Deploy (GitHub Pages, custom domain)

Push to `main` → [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds with
`withastro/action` and publishes via `actions/deploy-pages`. **One-time human steps:**

1. **Repo → Settings → Pages → Source: GitHub Actions.**
2. **Custom domain** — `public/CNAME` is `www.madkings.com`. At the registrar:
   - `www` → CNAME to `<github-username-or-org>.github.io`
   - apex `madkings.com` → A records `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`
     (+ AAAA equivalents) to redirect apex → www.
   - Enable **Enforce HTTPS** once the cert provisions.
3. **Cutover care:** the old site still pulls leads — confirm retired old blog URLs 301 to the
   new ones (the `redirects` map), then re-submit `/sitemap-index.xml` in Search Console.
4. **Contact form:** nothing to configure — confirm `hello@madkings.com` is a live mailbox.

If you ever deploy to `https://<user>.github.io/madkings/` instead, set `base: '/madkings/'`
in `astro.config.mjs` and delete `public/CNAME`.

---

## Good to know

- **`vite` is pinned to `7.3.5`** via `overrides` in `package.json`. `@tailwindcss/vite@4`
  pulls Vite 8, which currently breaks Astro 6's build (`Missing field tsconfigPaths`).
  Pinning Vite 7 aligns both for a clean build — remove the override once the Tailwind Vite
  plugin supports Astro 6's Vite.
- **`npm audit`** flags moderate advisories in `yaml`, reached **only** via `@astrojs/check`'s
  language server (a dev/type-check dependency) — not in the shipped `dist/`. `npm audit fix
  --force` would downgrade `@astrojs/check` (breaking), so it's left. Re-check on the next
  `@astrojs/check` release.
- **Lighthouse** wasn't captured in the dev container (no Chrome). The site is built to the
  targets (single h1/page, self-hosted fonts, semantic markup, AA contrast, no render-blocking
  CDN) — run it against the deployed URL to confirm.
- A few content items are intentional, honest placeholders pending real assets: the client
  logos are low-res 2018 originals (replace with vector versions), and there are no case
  studies yet (add only with real, client-approved numbers).
