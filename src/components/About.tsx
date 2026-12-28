import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { about, certifications, experience } from '@/data';

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

export function About() {
  const [expandedExpId, setExpandedExpId] = useState<string | null>(null);

  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[975px] px-5 sm:px-6 py-20 sm:py-28 border-t border-[#E4E0D8]"
    >
      <motion.div {...revealProps}>
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#77736C]">
          {about.label}
        </p>

        <h2 className="mt-4 max-w-[720px] text-[clamp(2rem,4.5vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[#1C1B19]">
          {about.headline}
        </h2>
      </motion.div>

      {/* Main 2-column About grid */}
      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-[1.22fr_1fr] md:gap-16">
        {/* Left: Paragraphs */}
        <motion.div
          {...revealProps}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 text-[16px] sm:text-[17px] leading-[1.7] text-[#77736C]"
        >
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className="max-w-[54ch]">
              {paragraph}
            </p>
          ))}
        </motion.div>

        {/* Right: Hairline metadata list */}
        <motion.dl
          {...revealProps}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col"
        >
          {about.meta.map((item, index) => (
            <div
              key={item.label}
              className={`py-5 ${index === 0 ? 'pt-0' : 'border-t border-[#E4E0D8]'}`}
            >
              <dt className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#77736C]">
                {item.label}
              </dt>
              <dd className="mt-2 text-[14.5px] font-medium leading-[1.45] text-[#1C1B19]">
                {item.hasStatusDot ? (
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E7D4F]"
                      aria-hidden="true"
                    />
                    <span>{item.value}</span>
                  </span>
                ) : (
                  item.value
                )}
              </dd>
              {item.subvalue && (
                <dd className="mt-1 text-[13px] font-normal text-[#77736C]">
                  {item.subvalue}
                </dd>
              )}
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Experience subsection in the same minimal hairline aesthetic */}
      <motion.div
        {...revealProps}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="mt-16 pt-12 border-t border-[#E4E0D8]"
      >
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#77736C]">
          EXPERIENCE
        </p>

        <div className="mt-6 divide-y divide-[#E4E0D8]">
          {experience.map((item) => {
            const isExpanded = expandedExpId === item.id;
            return (
              <div key={item.id} className="py-6 first:pt-0 last:pb-0">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#77736C]">
                      {item.period} · {item.duration} · {item.arrangement} · {item.employmentType}
                    </p>
                    <h3 className="mt-2 text-[20px] font-bold tracking-[-0.02em] text-[#1C1B19]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-[14.5px] text-[#77736C]">
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 text-[#1C1B19] hover:opacity-75 transition-opacity"
                      >
                        <span>{item.company}</span>
                        <ArrowUpRight
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    </p>
                  </div>

                  {/* Verified Internship Documents */}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 sm:justify-end shrink-0">
                    {item.documents.map((doc) => (
                      <a
                        key={doc.label}
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 text-[12.5px] font-medium text-[#77736C] hover:text-[#1C1B19] transition-colors whitespace-nowrap"
                      >
                        <span>{doc.label}</span>
                        <ArrowUpRight
                          size={12}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    ))}
                  </div>
                </div>

                <p className="mt-3 max-w-[66ch] text-[14.5px] leading-[1.65] text-[#77736C]">
                  {item.summary}
                </p>

                <button
                  type="button"
                  onClick={() => setExpandedExpId(isExpanded ? null : item.id)}
                  aria-expanded={isExpanded}
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#1C1B19] hover:opacity-70 transition-opacity"
                >
                  <span>{isExpanded ? 'Hide responsibilities' : 'View responsibilities'}</span>
                  <ChevronDown
                    size={13}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.ul
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-4 space-y-2 max-w-[68ch] text-[14px] leading-[1.6] text-[#77736C]"
                    >
                      {item.responsibilities.map((resp) => (
                        <li key={resp} className="flex gap-2.5">
                          <span aria-hidden="true" className="text-[#C7C1B6] select-none">
                            —
                          </span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Certifications minimal hairline row */}
      <motion.div
        {...revealProps}
        transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 pt-10 border-t border-[#E4E0D8]"
      >
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#77736C]">
          CERTIFICATIONS
        </p>

        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-10">
          {certifications.map((cert) => (
            <div key={cert.title}>
              <p className="text-[14.5px] font-semibold text-[#1C1B19]">
                {cert.title}
                <span className="ml-2 font-mono text-[11px] font-normal text-[#77736C]">
                  · {cert.issuer}
                </span>
              </p>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#77736C]">
                {cert.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
