import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center md:px-10">
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Designed &amp; developed with curiosity.
          </p>
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.emailHref}
              aria-label="Send email"
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <span className="font-mono-label text-xs text-[var(--text-secondary)]">
            © 2026
          </span>
        </div>
      </div>
    </footer>
  );
}
