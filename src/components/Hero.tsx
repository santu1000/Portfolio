import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import portraitColor from '../assets/santosh-portrait.webp';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-16 md:px-10 md:pt-20 md:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                {PROFILE.eyebrow}
              </span>

              <span className="inline-flex items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 px-2.5 py-1">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-deep)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-deep)]" />
                </span>
                <span className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--text-primary)]">
                  Open to opportunities
                </span>
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl leading-[1.03] font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-[3.75rem] lg:text-[4.25rem]"
            >
              Building useful things with code{' '}
              <span className="text-[var(--accent-deep)]">&amp;</span> curiosity.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg"
            >
              I&apos;m Santosh Badiger, an Information Science and Engineering graduate
              passionate about building practical software, AI-powered applications and
              accessible technology.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 border border-[var(--text-primary)] bg-[var(--text-primary)] px-6 py-3 text-sm font-medium text-[var(--bg-primary)] transition-colors hover:bg-transparent hover:text-[var(--text-primary)]"
              >
                <span>Explore Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-transparent px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] hover:bg-[var(--bg-secondary)]/60"
              >
                <span>Get in Touch</span>
              </a>
            </motion.div>

            {/* Footer Metadata Strip inside Hero */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5"
            >
              <div className="font-mono-label inline-flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-deep)]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>

              <a
                href="#about"
                className="font-mono-label group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <span>Scroll to explore</span>
                <ArrowDown
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Right Editorial Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 mx-auto w-full max-w-[330px] sm:max-w-[360px] lg:order-2 lg:col-span-5 lg:max-w-none"
          >
            <div className="relative lg:pl-6">
              {/* Architectural offset backdrop plate */}
              <div
                aria-hidden="true"
                className="absolute -right-3 -bottom-3 hidden h-full w-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] sm:block"
              />

              {/* Portrait Frame */}
              <figure className="relative border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-2.5 shadow-[var(--shadow-editorial)]">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#E7E4DA]">
                  <img
                    src={portraitColor}
                    alt="Portrait of Santosh S. Badiger, Information Science and Engineering graduate"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                    loading="eager"
                    decoding="async"
                  />
                  {/* Subtle editorial paper texture vignette */}
                  <div
                    aria-hidden="true"
                    className="editorial-grain pointer-events-none absolute inset-0 opacity-45 mix-blend-multiply dark:mix-blend-soft-light"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5"
                  />
                </div>

                <figcaption className="mt-2.5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2">
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    FIG. 01 · PORTRAIT
                  </span>
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--text-primary)]">
                    B.E. ISE · 2026
                  </span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
