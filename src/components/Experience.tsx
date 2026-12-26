import { motion } from 'framer-motion';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 border-b border-[var(--border-subtle)] pb-8"
        >
          <p className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
            04 / BACKGROUND
          </p>
          <h2
            id="experience-heading"
            className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl"
          >
            Education &amp; Experience.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h3 className="font-mono-label mb-6 text-xs uppercase tracking-[0.16em] text-[var(--accent-deep)]">
              Academic Education
            </h3>

            <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              {EDUCATION.map((edu) => (
                <article key={edu.institution} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                      {edu.period}
                    </span>
                    <span className="font-mono-label border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)]">
                      {edu.score}
                    </span>
                  </div>

                  <h4 className="font-display mt-3 text-xl font-semibold text-[var(--text-primary)]">
                    {edu.institution}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
                    {edu.degree}
                  </p>
                  <p className="font-mono-label mt-2 text-[11px] text-[var(--text-secondary)]">
                    {edu.location}
                  </p>
                </article>
              ))}
            </div>
          </motion.div>

          {/* Certifications & Training Experience Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h3 className="font-mono-label mb-6 text-xs uppercase tracking-[0.16em] text-[var(--accent-deep)]">
              Certifications &amp; Experience
            </h3>

            <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
              {EXPERIENCE.map((item) => (
                <article key={item.organization} className="py-6">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                      {item.organization}
                    </h4>
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      Training &amp; Practice
                    </span>
                  </div>

                  <p className="font-mono-label mt-1.5 text-xs text-[var(--accent-deep)]">
                    {item.role}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-[var(--accent-deep)]"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
