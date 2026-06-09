// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.madkings.com',
  // base stays '/' because we deploy to a CUSTOM DOMAIN, not a project subpath.
  // If you ever deploy to https://<user>.github.io/madkings/ instead,
  // set base: '/madkings/' and remove public/CNAME.
  base: '/',
  // Bind dev/preview to 0.0.0.0 so the server is reachable from outside the dev
  // container (the devcontainer forwards port 4321). `host: true` = all interfaces.
  server: { host: true, port: 4321 },
  integrations: [react(), sitemap()],
  // Cast: @tailwindcss/vite bundles its own Vite types, which mismatch Astro 6's
  // (rolldown-)Vite types under `astro check`. The plugin is runtime-correct;
  // this cast only quiets the type checker.
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
  // Old URL → new URL map. Astro emits static redirect pages for these.
  // Populated from the live madkings.com sitemap (2026-06) so residual SEO
  // — which already produces leads on the dead site — isn't lost on cutover.
  // JC: cross-check against Search Console's top old URLs and add any others.
  redirects: {
    // --- Re-published archive posts (old slugs → new slugs) ---
    '/blog/decathlon-growth-marketing': '/writing/decathlon-teardown',
    '/blog/what-full-funnel-optimisation-actually-means': '/writing/growth-vs-digital-marketing',
    '/blog/learn-growth-hacking-or-die': '/writing/beginners-guide-growth-hacking',
    '/blog/growth-campfire-1-featuring-uber-menu-next-door-sortlist-elium': '/writing/growth-campfire-1',

    // --- Parked archive posts (kept for link equity → land on the writing index) ---
    '/blog/9-best-growth-marketing-tactics-and-tools-for-2019': '/writing',
    '/blog/growth-tools-fall-2017-selection-hotjar-chatfuel-and-drift': '/writing',
    '/blog/the-10-best-tools-to-hack-your-growth-in-2017': '/writing',
    '/blog/5-ways-to-kill-a-growth-team-%f0%9f%94%ab': '/writing',

    // --- Retired pages → nearest equivalent in the new IA ---
    '/blog': '/writing',
    '/methodology': '/approach',
    '/academy': '/approach',
    '/hire-a-growth-expert': '/services#fractional',
    '/expertises': '/services',
    '/contact/brussels': '/contact',
    '/contact/ghent': '/contact',
    '/terms-and-conditions': '/terms',
    // Note: /services, /contact already exist as real pages (no redirect needed).
  },
});
