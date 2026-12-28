import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { GlassBadge, GlassButton } from '@/components/liquid-glass';
import { personalInfo } from '@/data/portfolioData';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 md:pt-40 md:pb-[120px] px-4 sm:px-6 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-10 md:gap-12">
          {/* Editorial Intro */}
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex">
              <GlassBadge
                speed={0.14}
                tint={0.86}
                dotColor="#E5E0D8"
                className="h-7 w-[276px] sm:w-[292px] bg-[#4F5D75] text-white text-[11px] font-medium tracking-[0.01em]"
              >
                Open to Software Engineer & AI Roles
              </GlassBadge>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif-display text-[clamp(3.25rem,7.2vw,5.25rem)] leading-[1.02] tracking-[-0.02em] text-[#1F1E1C] font-normal">
                {personalInfo.fullName}
              </h1>
              <p className="text-[18px] sm:text-[19px] font-medium text-[#4F5D75] tracking-[-0.01em] leading-snug">
                Full-Stack Developer &amp; AI-Integrated Web Engineer
              </p>
            </div>

            <p className="max-w-[54ch] text-[17px] leading-[1.65] text-[#6B6760]">
              Computer Science undergraduate specializing in Artificial Intelligence,
              building reliable full-stack applications, real-time interfaces, and
              practical LLM workflows from database schema to deployment.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <GlassButton
                size="lg"
                material="tinted"
                onClick={() => scrollTo('projects')}
                icon={<ArrowDownRight />}
                className="bg-[#4F5D75] text-white hover:bg-[#435066] text-[15px] font-medium px-6"
              >
                View Projects
              </GlassButton>

              <GlassButton
                size="lg"
                onClick={() => scrollTo('contact')}
                className="text-[#1F1E1C] text-[15px] font-medium px-6 border-[#E5E0D8]"
              >
                Hire Me
              </GlassButton>
            </div>
          </div>

          {/* Portrait in a clean, simple rounded frame */}
          <div className="md:col-span-5 flex justify-start md:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[360px]">
              <div className="overflow-hidden rounded-[28px] border border-[#E5E0D8] bg-[#FBF9F6] p-2 shadow-[0_20px_50px_rgba(31,30,28,0.06)]">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#EDE8E0]">
                  <img
                    src={personalInfo.avatar}
                    alt={`${personalInfo.fullName} portrait`}
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
              <p className="mt-3 text-[13px] text-[#6B6760] md:text-right">
                {personalInfo.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
