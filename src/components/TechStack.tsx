import { motion } from 'framer-motion';
import { TECH_STACK } from '../data/portfolioData';

export function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              03 / CAPABILITIES
            </p>
            <h2
              id="stack-heading"
              className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl"
            >
              Tech Stack &amp; Tools.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Languages, frameworks, APIs, and core engineering fundamentals I work with across
            web, mobile, and AI-driven systems.
          </p>
        </motion.div>

        {/* Swiss Typographic Skill Matrix */}
        <div className="grid grid-cols-1 border-t border-l border-[var(--border-subtle)] sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between border-r border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 transition-colors duration-200 hover:bg-[var(--bg-secondary)]/35"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-mono-label text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--accent-deep)]">
                    {group.category}
                  </h3>
                  <span className="font-mono-label text-[10px] text-[var(--text-secondary)]">
                    0{idx + 1}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-display text-lg font-medium text-[var(--text-primary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
