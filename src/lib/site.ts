/**
 * Single source of truth for site-wide constants pulled from
 * docs/strategy-and-copy.md (footer, contact block, meta defaults, nav).
 * {{ TODO: JC }} items are flagged inline and collected in the README.
 */

export const SITE = {
  name: 'MAD Kings',
  tagline: 'Technical GTM Studio',
  url: 'https://www.madkings.com',
  email: 'hello@madkings.com', // confirmed by JC (2026-06)
  description:
    'MAD Kings designs, builds, and runs full-funnel go-to-market engines you own — strategy, data, automation, and tooling, on an open European stack. No vendor lock-in.',
  // Title pattern from the doc: "{Page} — MAD Kings · Technical GTM Studio"
  titleSuffix: 'MAD Kings · Technical GTM Studio',
  // PNG (not SVG) for broad social-platform support; 1200×630.
  ogImage: '/og/default.png',
  legal: 'The MAD Company sprl · VAT BE 0640.811.001',
  copyright: '© 2015–2026 MAD Kings',
  canvasUrl: 'https://growthmarketingcanvas.com',
  // {{ TODO: JC }} — direct PDF link for the Canvas, if a deep link exists.
  canvasPdfUrl: 'https://growthmarketingcanvas.com',
  // Archived 2019 general conditions (French). Served locally — the original
  // assets.madkings.com host has a broken TLS cert.
  legalPdf: '/legal/mad-company-conditions-generales-2019.pdf',
} as const;

// Location only — phone numbers removed per JC (2026-06). Brussels base; the
// firm works across Europe. (Ghent office dropped.)
export const LOCATION = 'Brussels, Belgium · working across Europe';

export const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/approach', label: 'Approach' },
  { href: '/stack', label: 'Stack' },
  { href: '/work', label: 'Work' },
  { href: '/writing', label: 'Writing' },
] as const;

// Social profiles (verified live 2026-06). Twitter → X.
export const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/10813747/' },
  { label: 'X', href: 'https://x.com/madkingsag' },
  { label: 'Facebook', href: 'https://www.facebook.com/madkingsag/' },
  { label: 'Instagram', href: 'https://www.instagram.com/madkingsag/' },
] as const;

