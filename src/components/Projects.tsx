import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { ADDITIONAL_REPO, PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { ProjectThumbnail } from './ProjectThumbnail';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              02 / SELECTED WORK
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl md:text-5xl"
            >
              Selected Work.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
            A collection of things I&apos;ve built, explored and learned from.
          </p>
        </motion.div>

        {/* Asymmetric Editorial Grid: Project 01 spans full width as lead case study; 02–05 sit in balanced 2-col grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, index) => {
            const isLead = index === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col border border-[var(--border-subtle)] bg-[var(--bg-primary)] transition-colors duration-300 hover:border-[var(--border-strong)] ${
                  isLead ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Thumbnail Trigger */}
                <button
                  type="button"
                  data-cursor="project"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect details for ${project.title}`}
                  className={`relative block overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-left focus-visible:z-10 ${
                    isLead
                      ? 'aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:border-r lg:border-b-0'
                      : 'aspect-[16/10] w-full'
                  }`}
                >
                  <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.035]">
                    <ProjectThumbnail projectId={project.id} />
                  </div>
                  <span className="font-mono-label absolute top-3 left-3 border border-[var(--border-strong)] bg-[var(--bg-primary)]/90 px-2 py-0.5 text-[10px] font-medium tracking-[0.14em] text-[var(--text-primary)]">
                    {project.number}
                  </span>
                </button>

                {/* Card Body */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                    isLead ? 'lg:col-span-6 lg:p-9' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--accent-deep)]">
                        {project.category}
                      </span>
                      {project.contextLabel && (
                        <span className="font-mono-label hidden text-[10px] text-[var(--text-secondary)] sm:inline">
                          {project.contextLabel}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="font-display text-left text-2xl font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-deep)]"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] md:text-[15px]">
                      {project.shortDescription}
                    </p>

                    {/* Compact feature preview on Lead Card */}
                    {isLead && (
                      <ul className="mt-5 grid grid-cols-1 gap-1.5 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
                        {project.features.slice(0, 4).map((feat) => (
                          <li
                            key={feat}
                            className="font-mono-label text-[11px] text-[var(--text-secondary)]"
                          >
                            · {feat}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 pt-5 border-t border-[var(--border-subtle)]">
                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-label border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 px-2 py-0.5 text-[10.5px] text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions Row */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="font-mono-label inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent-deep)]"
                      >
                        <span>Project Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source code on GitHub`}
                          className="font-mono-label inline-flex items-center gap-1.5 border border-[var(--border-subtle)] px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Additional GitHub Repository Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-8 flex flex-col items-start justify-between gap-4 border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-6 py-5 sm:flex-row sm:items-center"
        >
          <div>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              ARCHIVE REPOSITORY
            </span>
            <p className="font-display mt-1 text-base font-medium text-[var(--text-primary)]">
              {ADDITIONAL_REPO.title}
              <span className="ml-2.5 text-sm font-normal text-[var(--text-secondary)]">
                — {ADDITIONAL_REPO.description}
              </span>
            </p>
          </div>
          <a
            href={ADDITIONAL_REPO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-label inline-flex shrink-0 items-center gap-1.5 border border-[var(--border-subtle)] px-3.5 py-2 text-[11px] uppercase tracking-[0.1em] text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
