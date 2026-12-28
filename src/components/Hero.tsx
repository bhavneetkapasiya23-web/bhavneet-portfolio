import { useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { GlassButton } from '@/components/liquid-glass';
import { ProfilePhoto } from '@/components/ProfilePhoto';
import { profile } from '@/data';

interface HeroProps {
  onNavigate: (id: string) => void;
}

const fadeUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const backgroundWordY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-72px)] w-full items-center overflow-x-clip py-14 sm:py-20"
    >
      {/* Massive very faint background role word with subtle scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: backgroundWordY }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center select-none overflow-hidden"
      >
        <span className="font-sans text-[clamp(4.5rem,17.5vw,16.5rem)] font-extrabold leading-none tracking-[-0.045em] text-[#1C1B19]/[0.045] whitespace-nowrap">
          {profile.heroBackgroundWord}
        </span>
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-[975px] flex-col-reverse items-start justify-between gap-12 px-5 sm:px-6 md:flex-row md:items-center md:gap-10">
        {/* Left: Copy */}
        <div className="w-full max-w-[560px]">
          <motion.p
            custom={0.05}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#77736C]"
          >
            {profile.roleLabel}
          </motion.p>

          <motion.h1
            custom={0.14}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="mt-4 text-[clamp(2.65rem,6vw,4.35rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#1C1B19]"
          >
            {profile.fullName}
          </motion.h1>

          <motion.p
            custom={0.23}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="mt-5 text-[18px] sm:text-[19px] font-normal leading-[1.5] text-[#77736C]"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            custom={0.32}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11.5px] tracking-[0.02em] text-[#77736C]"
          >
            {profile.heroSkills.map((skill, index) => (
              <span key={skill} className="inline-flex items-center gap-3">
                <span>{skill}</span>
                {index < profile.heroSkills.length - 1 && (
                  <span aria-hidden="true" className="text-[#CFCAC0]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </motion.div>

          <motion.div
            custom={0.41}
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <GlassButton
              asChild
              material="tinted"
              size="md"
              className="bg-neutral-900 text-white"
              icon={<ArrowDown size={15} strokeWidth={2} aria-hidden="true" />}
            >
              <a href="#work" onClick={(e) => handleLinkClick(e, 'work')}>
                View my work
              </a>
            </GlassButton>

            <GlassButton
              asChild
              size="md"
              className="border-[#E4E0D8] text-[#1C1B19]"
              icon={<ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />}
            >
              <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>
                Get in touch
              </a>
            </GlassButton>
          </motion.div>
        </div>

        {/* Right: Backgroundless grayscale portrait lifted slightly higher */}
        <motion.div
          custom={0.18}
          initial="hidden"
          animate="visible"
          variants={fadeUpVariants}
          className="shrink-0 self-start md:self-center md:-mt-10"
        >
          <ProfilePhoto
            src={profile.profileImage}
            alt={profile.profileAlt}
            initials={profile.initials}
            priority
            className="h-[285px] w-[250px] sm:h-[335px] sm:w-[295px] md:h-[380px] md:w-[335px] rounded-b-full"
            initialsClassName="text-4xl font-semibold tracking-tight"
          />
        </motion.div>
      </div>
    </section>
  );
}
