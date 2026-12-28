import React from 'react';
import { Award, GraduationCap } from 'lucide-react';
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion';
import { Reveal } from '@/components/Reveal';
import { certifications, educationList } from '@/data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      className="relative pb-[72px] md:pb-[120px] px-4 sm:px-6"
    >
      <div className="mx-auto max-w-[1100px] space-y-8">
        <Reveal>
          <div className="space-y-2">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#4F5D75]">
              Education &amp; Credentials
            </p>
            <h2 className="font-serif-display text-[clamp(2rem,4vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-[#1F1E1C] font-normal">
              Academic foundation
            </h2>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <GlassAccordion
            variant="tiles"
            defaultValue={['edu-0']}
            tint={0.76}
            className="text-[#1F1E1C]"
          >
            {educationList.map((edu, index) => (
              <GlassAccordionItem
                key={edu.degree}
                value={`edu-${index}`}
                className="border-[#E5E0D8] text-[#1F1E1C]"
              >
                <GlassAccordionTrigger className="py-5 text-[#1F1E1C] hover:no-underline">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 w-full pr-3">
                    <span className="flex items-center gap-2.5 text-[16px] sm:text-[17px] font-semibold tracking-[-0.01em] text-[#1F1E1C]">
                      <GraduationCap className="h-4 w-4 text-[#4F5D75] shrink-0" />
                      <span>{edu.degree}</span>
                    </span>
                    <span className="text-[13px] font-normal text-[#6B6760] whitespace-nowrap sm:ml-4 pl-6.5 sm:pl-0">
                      {edu.period}
                    </span>
                  </div>
                </GlassAccordionTrigger>
                <GlassAccordionContent className="pb-5 pl-6.5 pr-4 space-y-2 text-[#6B6760]">
                  <p className="text-[15px] font-medium text-[#1F1E1C]">
                    {edu.institution} · <span className="font-normal text-[#6B6760]">{edu.location}</span>
                  </p>
                  {edu.details && edu.details.length > 0 && (
                    <ul className="list-disc list-inside space-y-1 text-[15px] leading-[1.6] text-[#6B6760]">
                      {edu.details.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  )}
                </GlassAccordionContent>
              </GlassAccordionItem>
            ))}

            <GlassAccordionItem
              value="certifications"
              className="border-[#E5E0D8] text-[#1F1E1C]"
            >
              <GlassAccordionTrigger className="py-5 text-[#1F1E1C] hover:no-underline">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 w-full pr-3">
                  <span className="flex items-center gap-2.5 text-[16px] sm:text-[17px] font-semibold tracking-[-0.01em] text-[#1F1E1C]">
                    <Award className="h-4 w-4 text-[#4F5D75] shrink-0" />
                    <span>Certifications</span>
                  </span>
                  <span className="text-[13px] font-normal text-[#6B6760] whitespace-nowrap sm:ml-4 pl-6.5 sm:pl-0">
                    GreatStack
                  </span>
                </div>
              </GlassAccordionTrigger>
              <GlassAccordionContent className="pb-5 pl-6.5 pr-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  {certifications.map((cert) => (
                    <div
                      key={cert.title}
                      className="rounded-2xl border border-[#E5E0D8] bg-[#FBF9F6] p-4 space-y-1"
                    >
                      <div className="text-[15px] font-semibold text-[#1F1E1C]">
                        {cert.title}
                      </div>
                      <div className="text-[13px] font-medium text-[#4F5D75]">
                        {cert.issuer}
                      </div>
                      {cert.description && (
                        <p className="text-[14px] leading-[1.55] text-[#6B6760] pt-1">
                          {cert.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </GlassAccordionContent>
            </GlassAccordionItem>
          </GlassAccordion>
        </Reveal>
      </div>
    </section>
  );
};
