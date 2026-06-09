import { useState } from 'react';

interface Layer {
  layer: string;
  job: string;
  open: string;
  replaces: string;
  why: string;
}

/** The Open GTM Stack — data verbatim from docs/strategy-and-copy.md (Page 4). */
const LAYERS: Layer[] = [
  { layer: 'Web analytics', job: 'Privacy-first traffic insight', open: 'Plausible / Matomo', replaces: 'GA4', why: 'Lightweight, GDPR-clean, no data sold.' },
  { layer: 'Product analytics', job: 'Behavioural / funnel analysis', open: 'PostHog', replaces: 'Amplitude / Mixpanel', why: 'Self-hostable, full funnel + session replay.' },
  { layer: 'Customer-data layer', job: 'One clean source of truth', open: 'Warehouse + Airbyte', replaces: 'Segment', why: 'Data in your warehouse; 350+ connectors.' },
  { layer: 'CRM', job: 'Contacts, companies, pipeline', open: 'Twenty', replaces: 'HubSpot CRM / Salesforce', why: 'Flexible object model, no per-seat gouging.' },
  { layer: 'Marketing automation', job: 'Nurture, scoring, journeys', open: 'Mautic', replaces: 'HubSpot Marketing Hub', why: 'Most mature open MA; full nurture + scoring.' },
  { layer: 'Email at scale', job: 'Campaigns + transactional', open: 'Listmonk', replaces: 'Klaviyo / Mailchimp', why: 'Millions of sends on tiny hardware, no per-contact tax.' },
  { layer: 'Forms & surveys', job: 'Capture + feedback', open: 'Formbricks', replaces: 'Typeform / HubSpot forms', why: 'No-code, self-hosted, full analytics.' },
  { layer: 'Experimentation', job: 'A/B and feature flags', open: 'PostHog / GrowthBook', replaces: 'Optimizely / VWO', why: 'Test without enterprise pricing.' },
  { layer: 'Orchestration', job: 'Wire it all together + AI', open: 'n8n', replaces: 'Zapier / Make', why: 'Self-hosted automation, AI steps, no task tax.' },
  { layer: 'Scheduling', job: 'Booking without the leak', open: 'Cal.com', replaces: 'Calendly', why: 'Open, embeddable, yours.' },
  { layer: 'BI / dashboards', job: 'See it all in one place', open: 'Metabase', replaces: 'Looker / Tableau', why: 'Clean SQL-or-clicks reporting on your data.' },
  { layer: 'Hosting', job: 'Run it on your terms', open: 'European infrastructure', replaces: 'US hyperscaler defaults', why: 'Sovereign by default, subject to EU law.' },
];

/**
 * The signature element: the Open GTM Stack as a clean technical schematic.
 * Each row: [ open tool you own ] → replaces → [ rented tool ].
 * - Accent (orange) marks "you own this".
 * - Click / Enter / Space, or hover, reveals the "why".
 * - Real semantic list + buttons; fully keyboard-navigable; not a flat image.
 */
export default function StackSchematic() {
  const [active, setActive] = useState<number | null>(null);

  const toggle = (i: number) => setActive((cur) => (cur === i ? null : i));

  return (
    <div className="reveal">
      {/* Column key */}
      <div className="mb-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-1 text-[var(--color-ink-muted)]">
        <span className="label-mono text-[var(--accent-text)]">You own this</span>
        <span className="label-mono text-center opacity-0" aria-hidden="true">replaces</span>
        <span className="label-mono text-right">You used to rent</span>
      </div>

      <ul className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-ink)]/12 bg-[var(--color-paper)]">
        {LAYERS.map((row, i) => {
          const open = active === i;
          return (
            <li key={row.layer} className="border-b border-[var(--color-ink)]/8 last:border-b-0">
              <button
                type="button"
                onClick={() => toggle(i)}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                aria-expanded={open}
                aria-controls={`stack-why-${i}`}
                className="grid w-full grid-cols-[1fr_auto_1fr] items-stretch gap-2 text-left transition-colors hover:bg-[var(--color-orange-tint)] sm:gap-3"
              >
                {/* Open tool — owned, accent-marked */}
                <span className="flex flex-col gap-0.5 border-l-2 border-[var(--color-orange)] bg-[var(--color-orange-tint)]/40 px-3 py-3 sm:px-4">
                  <span className="label-mono text-[10px] text-[var(--color-ink-muted)]">{row.layer}</span>
                  <span className="font-[var(--font-mono)] text-sm font-semibold text-[var(--color-ink-fg)] sm:text-base">
                    {row.open}
                  </span>
                </span>

                {/* Arrow / replaces */}
                <span className="flex items-center justify-center px-1 text-[var(--color-slate)]" aria-hidden="true">
                  <span className="hidden sm:inline label-mono text-[10px]">replaces</span>
                  <span className="sm:hidden">→</span>
                </span>

                {/* Rented tool */}
                <span className="flex flex-col items-end justify-center gap-0.5 px-3 py-3 text-right sm:px-4">
                  <span className="font-[var(--font-mono)] text-sm text-[var(--color-ink-muted)] line-through decoration-[var(--color-bad)]/50">
                    {row.replaces}
                  </span>
                </span>
              </button>

              {/* The "why" — revealed on hover/click/keyboard */}
              <div
                id={`stack-why-${i}`}
                role="region"
                hidden={!open}
                className="border-t border-[var(--color-slate)]/15 bg-[var(--color-slate-tint)]/50 px-4 py-3"
              >
                <p className="text-sm text-[var(--color-ink-fg)]">
                  <span className="label-mono text-[var(--color-slate)]">{row.job}</span>
                  <span className="mx-2 text-[var(--color-ink-muted)]">—</span>
                  {row.why}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 px-1 text-xs text-[var(--color-ink-muted)]">
        Hover or tap a layer for the why. Illustrative reference architecture — final picks depend on your situation.
      </p>
    </div>
  );
}
