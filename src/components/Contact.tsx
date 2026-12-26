import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--bg-primary)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-12 border border-[var(--border-strong)] bg-[var(--bg-secondary)]/45 p-8 sm:p-12 lg:grid-cols-12 lg:items-end lg:p-14"
        >
          <div className="lg:col-span-7">
            <p className="font-mono-label mb-4 text-[11px] uppercase tracking-[0.18em] text-[var(--accent-deep)]">
              05 / CONTACT
            </p>
            <h2
              id="contact-heading"
              className="font-display text-3xl leading-[1.06] font-semibold text-[var(--text-primary)] sm:text-5xl"
            >
              Have an idea? Let&apos;s make it happen.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
              Interested in collaborating, discussing opportunities or building something
              meaningful? My inbox is always open.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.emailHref}
                className="group inline-flex items-center gap-2.5 border border-[var(--text-primary)] bg-[var(--text-primary)] px-6 py-3 text-sm font-medium text-[var(--bg-primary)] transition-colors hover:bg-transparent hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-primary)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-primary)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn Connect</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Santosh_Badiger_Resume.pdf"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-transparent px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] hover:bg-[var(--bg-primary)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <dl className="space-y-4">
              <div>
                <dt className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Direct Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={PROFILE.emailHref}
                    className="font-mono-label text-sm text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-deep)]"
                  >
                    {PROFILE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Base Location
                </dt>
                <dd className="mt-1 text-sm text-[var(--text-primary)]">{PROFILE.location}</dd>
              </div>
              <div>
                <dt className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Availability
                </dt>
                <dd className="mt-1 text-sm text-[var(--text-primary)]">
                  {PROFILE.availability}
                </dd>
              </div>
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
