import React from 'react';
import { Reveal } from '@/components/Reveal';
import { skillCategories } from '@/data/portfolioData';

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="relative py-[72px] md:py-[120px] px-4 sm:px-6"
    >
      <div className="mx-auto max-w-[1100px] space-y-12">
        <Reveal>
          <div className="space-y-3">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#4F5D75]">
              Skills
            </p>
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.25rem)] leading-[1.1] tracking-[-0.015em] text-[#1F1E1C] font-normal">
              Technical toolkit
            </h2>
            <p className="max-w-[65ch] text-[17px] leading-[1.65] text-[#6B6760]">
              Grouped by how I build—from core languages and frontend interfaces to
              relational storage and LLM-powered workflows.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {skillCategories.map((group) => (
              <div
                key={group.category}
                className="border-t border-[#E5E0D8] pt-5 space-y-3"
              >
                <div className="space-y-1">
                  <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-[#1F1E1C]">
                    {group.category}
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-[#6B6760]">
                    {group.description}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-1 text-[15px] text-[#1F1E1C]">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-baseline justify-between gap-3 py-0.5"
                    >
                      <span>{skill.name}</span>
                      {skill.tags && skill.tags.length > 0 && (
                        <span className="text-[12px] text-[#6B6760] truncate text-right">
                          {skill.tags[0]}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
