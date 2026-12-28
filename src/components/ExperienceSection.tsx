import React from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { GlassButton, GlassCard } from '@/components/liquid-glass';
import { Reveal } from '@/components/Reveal';
import { experienceList } from '@/data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative pb-[72px] md:pb-[120px] px-4 sm:px-6"
    >
      <div className="mx-auto max-w-[1100px] space-y-8">
        <Reveal>
          <div className="space-y-2">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#4F5D75]">
              Experience
            </p>
            <h2 className="font-serif-display text-[clamp(2rem,4vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-[#1F1E1C] font-normal">
              Industry internship
            </h2>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="space-y-6">
            {experienceList.map((exp) => (
              <GlassCard
                key={exp.id}
                surface="frosted"
                tintAmount="tinted"
                className="rounded-[24px] border border-[#E5E0D8]/80 p-6 sm:p-8 text-[#1F1E1C] space-y-6"
              >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-[#E5E0D8] pb-5">
                  <div className="space-y-1.5">
                    <h3 className="text-[22px] font-semibold tracking-[-0.01em] text-[#1F1E1C]">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-[#6B6760]">
                      {exp.companyUrl ? (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#4F5D75] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F5D75] rounded"
                        >
                          <span>{exp.company}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="font-medium text-[#4F5D75]">{exp.company}</span>
                      )}
                      {exp.cin && (
                        <>
                          <span aria-hidden="true" className="text-[#C8C0B4]">·</span>
                          <span className="font-mono text-[12px] text-[#6B6760]">
                            CIN: {exp.cin}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="md:text-right text-[14px] text-[#6B6760] space-y-0.5 shrink-0">
                    <div className="font-medium text-[#1F1E1C]">{exp.period}</div>
                    <div>
                      {exp.duration} · {exp.arrangement} · {exp.employmentType}
                    </div>
                  </div>
                </div>

                {/* Summary & Responsibilities */}
                <div className="space-y-4">
                  <p className="max-w-[65ch] text-[16px] leading-[1.65] text-[#6B6760]">
                    {exp.summary}
                  </p>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-[15px] leading-[1.6] text-[#1F1E1C]/90 list-disc pl-5 marker:text-[#4F5D75]">
                    {exp.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Tech & Official Letters */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-t border-[#E5E0D8] pt-5">
                  <p className="text-[13px] text-[#6B6760]">
                    <span className="font-medium text-[#1F1E1C]">Focus:</span>{' '}
                    {exp.techUsed.join(' · ')}
                  </p>

                  {exp.documents && exp.documents.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {exp.documents.map((doc) => (
                        <GlassButton
                          key={doc.url}
                          size="sm"
                          asChild
                          className="text-[#1F1E1C] border-[#E5E0D8] text-[13px] font-medium px-3.5"
                        >
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <FileText className="h-3.5 w-3.5 text-[#4F5D75]" />
                            <span>{doc.label}</span>
                          </a>
                        </GlassButton>
                      ))}
                    </div>
                  )}
                </div>
              </GlassCard>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
