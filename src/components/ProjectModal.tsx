import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[var(--border-strong)] bg-[var(--bg-primary)] shadow-2xl"
          >
            {/* Modal Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 px-6 py-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="font-mono-label text-xs font-medium text-[var(--accent-deep)]">
                  PROJECT {project.number}
                </span>
                <span className="text-[var(--border-strong)]">/</span>
                <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  {project.category}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Visual */}
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <ProjectThumbnail projectId={project.id} />
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8">
              <h3
                id="modal-project-title"
                className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {project.fullDescription}
              </p>

              {/* Features */}
              <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
                <h4 className="font-mono-label mb-4 text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Key Features &amp; Architecture
                </h4>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-snug text-[var(--text-primary)]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-deep)]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
                <h4 className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-label border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 px-2.5 py-1 text-[11px] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Action */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--text-primary)] bg-[var(--text-primary)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.1em] text-[var(--bg-primary)] transition-colors hover:bg-transparent hover:text-[var(--text-primary)]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>View Repository on GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    Repository link not publicly listed
                  </span>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text-primary)]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
