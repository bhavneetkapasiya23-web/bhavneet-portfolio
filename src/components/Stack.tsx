import { motion } from 'motion/react';
import { skillGroups } from '@/data';

export function Stack() {
  return (
    <section
      id="stack"
      className="mx-auto w-full max-w-[975px] px-5 sm:px-6 py-20 sm:py-28 border-t border-[#E4E0D8]"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#77736C]">
          STACK
        </p>
        <h2 className="mt-4 text-[clamp(2.15rem,4.5vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#1C1B19]">
          Tools &amp; Technologies
        </h2>
      </motion.div>

      <div className="mt-10 sm:mt-14 divide-y divide-[#E4E0D8] border-b border-[#E4E0D8]">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: Math.min(index * 0.04, 0.16),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-[240px_1fr] sm:items-baseline sm:gap-8"
          >
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#77736C]">
              {group.category}
            </h3>

            <p className="text-[15.5px] sm:text-[16px] leading-[1.7] text-[#1C1B19]">
              {group.items.map((item, itemIndex) => (
                <span key={item}>
                  <span>{item}</span>
                  {itemIndex < group.items.length - 1 && (
                    <span aria-hidden="true" className="mx-2.5 text-[#CFCAC0]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
