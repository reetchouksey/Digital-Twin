import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../../data/content';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-28 lg:py-40 px-4 sm:px-8 lg:px-12 pointer-events-none"> {/* responsive fix */}
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase mb-10 sm:mb-16 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]"> {/* responsive fix */}
          <span>[ 009 ] Launch Roadmap</span>
          <span>4 Simple Steps</span>
        </div>

        <h2 className="text-[clamp(1.75rem,5vw,3.75rem)] font-display font-extrabold tracking-tight text-slate-900 dark:text-[#F2F2EE] mb-12 sm:mb-20 leading-[1.05]"> {/* responsive fix */}
          From daily operations to confident business decisions.
        </h2>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 relative"> {/* responsive fix */}
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div key={step.step} className="flex flex-col justify-between pt-6 border-t border-black/[0.08] dark:border-white/[0.08] group">
              <div>
                {/* Giant Step Number in Outline Type */}
                <div className="text-6xl sm:text-7xl font-display font-extrabold text-outline text-slate-400 dark:text-white/40 group-hover:text-[#65A30D] dark:group-hover:text-[#B6FF3B] transition-colors mb-6">
                  {step.step}
                </div>

                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-[#F2F2EE] mb-3">
                  {step.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-white/60 font-body leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <div className="text-[11px] font-mono text-[#65A30D] dark:text-[#B6FF3B]/80 font-bold pt-4 border-t border-black/[0.06] dark:border-white/[0.06]">
                {step.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};