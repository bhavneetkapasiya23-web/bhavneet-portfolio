import { ArrowUpRight, Github } from 'lucide-react';
import { motion } from 'motion/react';
import { GlassButton } from '@/components/liquid-glass';
import { ProjectItem, projects } from '@/data';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem, trigger: HTMLButtonElement) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[975px] px-5 sm:px-6 py-20 sm:py-28 border-t border-[#E4E0D8]"
    >
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-[clamp(2.15rem,4.5vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#1C1B19]"
      >
        Projects
      </motion.h2>

      <div className="mt-10 sm:mt-14 divide-y divide-[#E4E0D8] border-b border-[#E4E0D8]">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.5,
              delay: Math.min(index * 0.05, 0.2),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="py-10 sm:py-12"
          >
            {/* Meta row: Index + Category · Status */}
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#77736C]">
              <span className="tabular-nums text-[#77736C]">{project.index}</span>
              <span>{project.category}</span>
              <span aria-hidden="true" className="text-[#C7C1B6]">
                ·
              </span>
              <span className="normal-case tracking-[0.02em]">
                {project.status} ({project.year})
              </span>
            </p>

            {/* Title */}
            <h3 className="mt-4 max-w-[740px] text-[clamp(1.55rem,3vw,2.15rem)] font-bold leading-[1.15] tracking-[-0.03em] text-[#1C1B19]">
              {project.title}
            </h3>

            {/* Short description */}
            <p className="mt-3.5 max-w-[600px] text-[15px] sm:text-[15.5px] leading-[1.65] text-[#77736C]">
              {project.description}
            </p>

            {/* Bottom row: tech tags left, links + View details GlassButton right */}
            <div className="mt-7 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] leading-[1.7] tracking-[0.01em] text-[#77736C] max-w-[540px]">
                {project.techStack.slice(0, 6).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
                {project.techStack.length > 6 && (
                  <span className="text-[#A39E96]">+{project.techStack.length - 6}</span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 shrink-0">
                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[12.5px] font-normal text-[#77736C] hover:text-[#1C1B19] transition-colors duration-150 whitespace-nowrap"
                  >
                    <Github size={13} strokeWidth={1.75} aria-hidden="true" />
                    <span>Source</span>
                  </a>
                )}

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[12.5px] font-normal text-[#77736C] hover:text-[#1C1B19] transition-colors duration-150 whitespace-nowrap"
                  >
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                    <span>Live Demo</span>
                  </a>
                )}

                <GlassButton
                  size="sm"
                  className="border-[#E4E0D8] text-[#1C1B19]"
                  icon={<ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />}
                  onClick={(event) =>
                    onSelectProject(project, event.currentTarget as HTMLButtonElement)
                  }
                >
                  View details
                </GlassButton>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
