import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[var(--bg-primary)]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        {/* Wordmark */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase transition-opacity hover:opacity-80"
        >
          <span className="inline-block h-2 w-2 border border-[var(--text-primary)] bg-[var(--accent)] transition-transform duration-300 group-hover:rotate-45" />
          <span className="font-display">{PROFILE.name}</span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-mono-label relative py-1 text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="h-4 w-px bg-[var(--border-subtle)]" aria-hidden="true" />

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.resumePath}
              download="Santosh_Badiger_Resume.pdf"
              className="font-mono-label inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-secondary)]/55 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-secondary)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-6 py-6 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((item, idx) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-3 text-base font-medium text-[var(--text-primary)]"
                >
                  <span className="font-display">{item.label}</span>
                  <span className="font-mono-label text-[11px] text-[var(--text-secondary)]">
                    0{idx + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <a
              href={PROFILE.resumePath}
              download="Santosh_Badiger_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="font-mono-label inline-flex w-full items-center justify-center gap-2 border border-[var(--text-primary)] bg-[var(--text-primary)] px-4 py-2.5 text-xs uppercase tracking-[0.12em] text-[var(--bg-primary)]"
            >
              <span>Download Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
