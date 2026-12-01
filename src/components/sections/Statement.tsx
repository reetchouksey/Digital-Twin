import React from 'react';
import { TextReveal } from '../ui/TextReveal';

interface StatementProps {
  morphProgress?: number;
}

export const Statement: React.FC<StatementProps> = ({ morphProgress = 0 }) => {
  return (
    <section id="statement" className="relative py-20 sm:py-32 md:py-48 px-4 sm:px-8 lg:px-12 pointer-events-none"> {/* responsive fix */}
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* Top Bracket Label */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase mb-8 sm:mb-12 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]"> {/* responsive fix */}
          <span>[ 002 ] Business Value</span>
          <span className="text-[#65A30D] dark:text-[#B6FF3B] font-bold">Live Sync: {Math.round(morphProgress * 100)}% Active</span>
        </div>

        {/* Oversized Statement Paragraph */}
        <div className="max-w-5xl">
          <TextReveal
            as="p"
            className="text-[clamp(1.65rem,4.6vw,4.2rem)] font-display font-semibold tracking-tight text-slate-900 dark:text-[#F2F2EE] leading-[1.18]" /* responsive fix */
          >
            We build live 3D copies of your factories, warehouses and projects, so you can watch, test and improve them before touching reality.
          </TextReveal>
        </div>

        {/* Status Indicator */}
        <div className="mt-10 sm:mt-16 flex items-center gap-3 sm:gap-4 text-xs font-mono text-slate-500 dark:text-white/50 uppercase"> {/* responsive fix */}
          <span className="w-1.5 h-1.5 rounded-full bg-[#B6FF3B]" />
          <span>One clear visual view connecting daily floor performance to leadership decisions</span>
        </div>
      </div>
    </section>
  );
};
