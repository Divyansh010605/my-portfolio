import { useState } from 'react';
import { profile } from '../data/portfolio';

const navLinks = [
  { code: '01', label: 'WORK', href: '#work' },
  { code: '02', label: 'ABOUT', href: '#about' },
  { code: '03', label: 'STACK', href: '#skills' },
  { code: '04', label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-bg/95">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:font-semibold focus:text-accent-ink"
      >
        SKIP_TO_CONTENT
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between border-x border-rule px-5 py-4 md:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-ink transition-colors hover:text-accent"
        >
          <span className="inline-block border border-accent px-1.5 py-0.5 text-xs text-accent">
            {profile.monogram}
          </span>
          <span>{profile.name.toUpperCase()}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6 font-mono text-xs text-muted">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-accent"
                >
                  <span className="text-rule">[{item.code}]</span> {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${profile.email}`}
            className="border border-accent bg-accent px-3 py-1.5 font-mono text-xs font-semibold text-accent-ink transition-colors hover:bg-transparent hover:text-accent"
          >
            EMAIL_ME ↗
          </a>
        </nav>

        <button
          type="button"
          className="border border-rule px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '[CLOSE]' : '[MENU]'}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="mx-auto max-w-6xl border-x border-t border-rule bg-surface px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-rule font-mono text-xs">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block py-3 text-ink transition-colors hover:text-accent"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="text-accent">[{item.code}]</span> {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
