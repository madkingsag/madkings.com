import { useState, type FormEvent } from 'react';

type Status = 'idle' | 'opened';

const STUCK_OPTIONS = [
  'Not enough of the right leads (Awareness / Acquisition)',
  "Leads don't convert or activate",
  "Customers don't stick around (Retention)",
  "We can't see what's working — our data's a mess",
  "We're locked into tools we hate",
  "Not sure — that's why I'm here",
];

const DESCRIBE_OPTIONS = [
  'Pre-launch / very early',
  'Funded startup, scaling',
  'Established company, fixing GTM',
  'Agency / partner inquiry',
  'Just browsing / student',
];

const BUDGET_OPTIONS = ['< €2k', '€2–5k', '€5–15k', '€15k+', 'Not sure yet'];

// Human-readable labels for each field, in the order they appear in the email body.
const FIELDS: { name: string; label: string }[] = [
  { name: 'name', label: 'Name' },
  { name: 'email', label: 'Work email' },
  { name: 'company', label: 'Company / website' },
  { name: 'selling', label: 'What they sell, and to whom' },
  { name: 'stuck', label: "Where GTM is stuck" },
  { name: 'describes', label: 'Best describes them' },
  { name: 'tried', label: 'Already tried' },
  { name: 'budget', label: 'Rough monthly budget' },
  { name: 'anything', label: 'Anything else' },
];

interface Props {
  email: string;
}

const fieldBase =
  'w-full rounded-[var(--radius-sm)] border border-[var(--color-ink)]/15 bg-[var(--color-paper)] px-3.5 py-2.5 text-[var(--color-ink-fg)] placeholder:text-[var(--color-ink-muted)]/60 focus:border-[var(--color-orange)] focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--color-orange)]';
const labelBase = 'mb-1.5 block text-sm font-semibold text-[var(--color-ink-fg)]';

/**
 * Zero-backend contact form: composes a pre-filled email and opens the visitor's
 * mail client via a mailto: link. No endpoint, no env vars, works the moment the
 * site is deployed. (Swap for a hosted form backend later if volume warrants it.)
 */
export default function ContactForm({ email }: Props) {
  const [status, setStatus] = useState<Status>('idle');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots fill this; humans never see it. Silently no-op.
    if (data.get('company_url')) {
      setStatus('opened');
      return;
    }

    const company = String(data.get('company') || '').trim();
    const subject = company
      ? `GTM enquiry — ${company}`
      : 'GTM enquiry via madkings.com';

    const body = FIELDS.map(({ name, label }) => {
      const value = String(data.get(name) || '').trim();
      return value ? `${label}:\n${value}\n` : null;
    })
      .filter(Boolean)
      .join('\n');

    const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    // Opening via location keeps it a user-gesture-triggered navigation.
    window.location.href = href;
    setStatus('opened');
  }

  if (status === 'opened') {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-lg)] border border-[var(--color-good)]/30 bg-[var(--color-good)]/8 p-8"
      >
        <p className="label-mono text-[var(--color-good)]">Almost there</p>
        <h3 className="mt-3 text-2xl text-[var(--color-ink-fg)]">Your email app should have opened.</h3>
        <p className="mt-3 text-[var(--color-ink-muted)]">
          Just hit send and it's on its way — we reply within one business day. If nothing opened,
          email us directly at{' '}
          <a className="font-semibold text-[var(--accent-text)] underline underline-offset-2" href={`mailto:${email}`}>
            {email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Honeypot: visually hidden, off the tab order, not announced. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_url">Leave this field empty</label>
        <input id="company_url" name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelBase}>Your name *</label>
          <input id="name" name="name" type="text" required autoComplete="name" className={fieldBase} />
        </div>
        <div>
          <label htmlFor="email" className={labelBase}>Work email *</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={fieldBase} />
        </div>
      </div>

      <div>
        <label htmlFor="company" className={labelBase}>Company / website *</label>
        <input id="company" name="company" type="text" required className={fieldBase} />
      </div>

      <div>
        <label htmlFor="selling" className={labelBase}>What do you sell, and to whom? *</label>
        <input id="selling" name="selling" type="text" required className={fieldBase} />
      </div>

      <fieldset>
        <legend className={labelBase}>Where's your go-to-market stuck right now? *</legend>
        <div className="space-y-2">
          {STUCK_OPTIONS.map((opt, i) => (
            <label key={opt} className="flex items-start gap-2.5 text-[var(--color-ink-fg)]">
              <input type="radio" name="stuck" value={opt} required={i === 0} className="mt-1 accent-[var(--color-orange)]" />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={labelBase}>Which best describes you? *</legend>
        <div className="space-y-2">
          {DESCRIBE_OPTIONS.map((opt, i) => (
            <label key={opt} className="flex items-start gap-2.5 text-[var(--color-ink-fg)]">
              <input type="radio" name="describes" value={opt} required={i === 0} className="mt-1 accent-[var(--color-orange)]" />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="tried" className={labelBase}>What have you already tried?</label>
        <input id="tried" name="tried" type="text" className={fieldBase} />
      </div>

      <fieldset>
        <legend className={labelBase}>Rough monthly budget for solving this? *</legend>
        <div className="flex flex-wrap gap-2">
          {BUDGET_OPTIONS.map((opt, i) => (
            <label
              key={opt}
              className="flex cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-ink)]/15 px-3 py-2 text-sm has-[:checked]:border-[var(--color-orange)] has-[:checked]:bg-[var(--color-orange-tint)]"
            >
              <input type="radio" name="budget" value={opt} required={i === 0} className="accent-[var(--color-orange)]" />
              <span className="font-[var(--font-mono)]">{opt}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="anything" className={labelBase}>Anything else?</label>
        <textarea id="anything" name="anything" rows={4} className={fieldBase} />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-[var(--radius-xs)] bg-[var(--color-orange)] px-6 py-3 font-semibold text-[var(--color-paper)] transition-colors hover:bg-[var(--color-orange-soft)]"
        >
          Send via email
        </button>
        <span className="text-sm text-[var(--color-ink-muted)]">Opens your mail app · we reply within one business day.</span>
      </div>
    </form>
  );
}
