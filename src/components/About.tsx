import { motion } from 'framer-motion';
import portraitMono from '../assets/santosh-portrait-mono.webp';
import { ABOUT_CONTENT } from '../data/portfolioData';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Header + Compact Profile Metadata + Monochrome Study */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              01 / ABOUT
            </p>
            <h2
              id="about-heading"
              className="font-display text-3xl leading-[1.12] font-semibold text-[var(--text-primary)] sm:text-4xl"
            >
              {ABOUT_CONTENT.heading}
            </h2>

            {/* Secondary monochrome portrait & compact facts plate */}
            <div className="mt-8 grid grid-cols-1 gap-5 border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 p-4 sm:grid-cols-12 sm:items-center">
              <div className="sm:col-span-5">
                <div className="relative aspect-[3/4] overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                  <img
                    src={portraitMono}
                    alt="Monochrome editorial portrait of Santosh Badiger"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <dl className="space-y-3 sm:col-span-7">
                {ABOUT_CONTENT.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-b border-[var(--border-subtle)] pb-2 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>

          {/* Right Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center space-y-6 lg:col-span-7 lg:pl-6"
          >
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'text-lg leading-relaxed font-medium text-[var(--text-primary)] md:text-xl'
                    : 'text-base leading-[1.75] text-[var(--text-secondary)] md:text-[17px]'
                }
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
