import React from 'react';
import { Layers, Brain, Zap } from 'lucide-react';
import { GlassCard } from '@/components/liquid-glass';
import { Reveal } from '@/components/Reveal';
import { coreStrengths } from '@/data/portfolioData';

const STRENGTH_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  Layers,
  Brain,
};

export const About: React.FC = () => {
  const featuredStrengths = coreStrengths.slice(0, 3);

  return (
    <section
      id="about"
      className="relative py-[72px] md:py-[120px] px-4 sm:px-6"
    >
      <div className="mx-auto max-w-[1100px] space-y-12">
        <Reveal>
          <div className="space-y-4">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#4F5D75]">
              About
            </p>
            <h2 className="font-serif-display text-[clamp(2.25rem,4.5vw,3.25rem)] leading-[1.1] tracking-[-0.015em] text-[#1F1E1C] font-normal">
              Engineering calm, dependable software end to end.
            </h2>
            <p className="max-w-[65ch] text-[17px] leading-[1.65] text-[#6B6760] pt-1">
              I&apos;m a B.Tech Computer Science (Artificial Intelligence) undergraduate at
              MIET, Meerut. I enjoy taking ideas from relational schema design and secure
              APIs through to crisp, responsive interfaces—combining React, TypeScript,
              Node.js, PostgreSQL, and practical LLM integrations to solve real workflows.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredStrengths.map((item) => {
              const Icon = STRENGTH_ICONS[item.iconName] || Layers;
              return (
                <GlassCard
                  key={item.title}
                  surface="frosted"
                  tintAmount="tinted"
                  className="p-7 rounded-[24px] border border-[#E5E0D8]/80 text-[#1F1E1C] transition-transform duration-200 hover:-translate-y-0.5 flex flex-col gap-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4F5D75]/10 text-[#4F5D75]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-[18px] font-semibold tracking-[-0.01em] text-[#1F1E1C]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#6B6760]">
                      {item.description}
                    </p>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
