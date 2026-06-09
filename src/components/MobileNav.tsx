import { useEffect, useRef, useState } from 'react';

interface NavItem {
  href: string;
  label: string;
}

interface Props {
  navItems: NavItem[];
}

/**
 * Accessible mobile hamburger menu.
 * - aria-expanded on the trigger
 * - focus trap while open
 * - Esc to close, returns focus to the trigger
 * - body scroll locked while open
 */
export default function MobileNav({ navItems }: Props) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    // Focus the first link in the panel.
    const focusables = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? [],
      );
    focusables()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key === 'Tab') {
        const items = focusables();
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      // Return focus to the trigger on close.
      (triggerRef.current ?? previouslyFocused)?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-xs)] text-[var(--color-ink-fg)] hover:bg-[var(--color-bone-soft)]"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {open ? (
            <>
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </>
          ) : (
            <>
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </>
          )}
        </svg>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          {/* Backdrop */}
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/60"
          />
          <div
            ref={panelRef}
            id="mobile-nav-panel"
            className="absolute right-0 top-0 flex h-full w-[min(20rem,82vw)] flex-col gap-1 border-l border-[var(--color-ink-line)] bg-[var(--color-ink)] p-5 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="label-mono text-[var(--color-bone-muted)]">Menu</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-xs)] text-[var(--color-paper)] hover:bg-[var(--color-ink-soft)]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </button>
            </div>

            <a href="/" className="rounded-[var(--radius-xs)] px-3 py-3 text-lg text-[var(--color-paper)] hover:bg-[var(--color-ink-soft)]">
              Home
            </a>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-[var(--radius-xs)] px-3 py-3 text-lg text-[var(--color-bone-fg)] hover:bg-[var(--color-ink-soft)]"
              >
                {item.label}
              </a>
            ))}

            <a
              href="/contact"
              className="mt-3 rounded-[var(--radius-xs)] bg-[var(--color-orange)] px-4 py-3 text-center font-semibold text-[var(--color-paper)] hover:bg-[var(--color-orange-soft)]"
            >
              Book an intro call
            </a>
            <a
              href="https://growthmarketingcanvas.com"
              className="mt-1 rounded-[var(--radius-xs)] px-3 py-3 text-center text-sm text-[var(--color-slate-soft)] hover:text-[var(--color-paper)]"
            >
              Download the Growth Marketing Canvas →
            </a>
          </div>
        </div>
      )}
    </>
  );
}
