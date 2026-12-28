import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProjectItem } from '@/data';

interface ProjectDetailsModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    // Move focus into the dialog for keyboard accessibility
    const frame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`project-modal-title-${project.id}`}
        >
          {/* Flat darkened backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[#1C1B19]/35"
          />

          {/* Flat editorial modal panel */}
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-[680px] flex-col overflow-hidden border border-[#E4E0D8] bg-[#F4F1EA]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E0D8] px-6 py-5 sm:px-8 sm:py-6">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#77736C]">
                  {project.index} · {project.category} · {project.status} ({project.year})
                </p>
                <h2
                  id={`project-modal-title-${project.id}`}
                  className="mt-2 text-[22px] sm:text-[26px] font-bold leading-[1.15] tracking-[-0.03em] text-[#1C1B19]"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-[13.5px] text-[#77736C]">{project.subtitle}</p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E4E0D8] text-[#1C1B19] hover:border-[#1C1B19] transition-colors cursor-pointer"
              >
                <X size={16} strokeWidth={1.75} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7 space-y-7">
              <div>
                <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#77736C]">
                  OVERVIEW
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-[#1C1B19]/90">
                  {project.longDescription}
                </p>
              </div>

              <div className="border-t border-[#E4E0D8] pt-6">
                <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#77736C]">
                  KEY HIGHLIGHTS
                </h3>
                <ul className="mt-3 space-y-2.5 text-[14.5px] leading-[1.6] text-[#77736C]">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-[#C7C1B6] select-none">
                        —
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#E4E0D8] pt-6">
                <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#77736C]">
                  TECH STACK
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[11.5px] leading-[1.7] text-[#1C1B19]">
                  {project.techStack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2.5">
                      <span>{tech}</span>
                      {idx < project.techStack.length - 1 && (
                        <span aria-hidden="true" className="text-[#CFCAC0]">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer links */}
            {(project.sourceUrl || project.liveDemoUrl) && (
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E0D8] px-6 py-4 sm:px-8">
                <div className="flex flex-wrap items-center gap-6">
                  {project.sourceUrl && (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#77736C] hover:text-[#1C1B19] transition-colors"
                    >
                      <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                      <span>Source code</span>
                    </a>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-[13px] font-semibold text-[#1C1B19] hover:opacity-70 transition-opacity"
                    >
                      <span>Open live demo</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="text-[12.5px] text-[#77736C] hover:text-[#1C1B19] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
