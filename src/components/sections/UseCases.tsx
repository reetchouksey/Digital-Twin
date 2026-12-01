import React, { useState } from 'react';

export const UseCases: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0);

  const industries = [
    {
      name: 'Manufacturing',
      benefit: 'Spot line bottlenecks early, cut unplanned downtime, and hit daily output targets consistently.',
      tag: 'PRODUCTION & OUTPUT',
    },
    {
      name: 'Logistics & Warehousing',
      benefit: 'Prevent dock congestion, speed up order picking, and prepare fulfillment for peak seasonal demand.',
      tag: 'FULFILLMENT & DISPATCH',
    },
    {
      name: 'Construction Projects',
      benefit: 'Keep multi-site builds on schedule by coordinating deliveries, heavy equipment, and site safety zones.',
      tag: 'TIMELINES & BUDGET',
    },
    {
      name: 'Healthcare Operations',
      benefit: 'Shorten patient wait times, speed up room turnover, and balance staff capacity during rush hours.',
      tag: 'CAPACITY & FLOW',
    },
    {
      name: 'Energy & Utilities',
      benefit: 'Plan scheduled maintenance windows smoothly and avoid service interruptions during peak demand.',
      tag: 'RELIABILITY & PLANNING',
    },
  ];

  return (
    <section id="use-cases" className="relative py-20 sm:py-28 lg:py-40 px-4 sm:px-8 lg:px-12 pointer-events-none"> {/* responsive fix */}
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase mb-10 sm:mb-16 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]"> {/* responsive fix */}
          <span>[ 010 ] Industries We Serve</span>
          <span>5 Key Sectors</span>
        </div>

        {/* Large List of Industries as Huge Hoverable / Tappable Text */}
        <div className="divide-y divide-black/[0.08] dark:divide-white/[0.08] border-b border-black/[0.08] dark:border-white/[0.08]">
          {industries.map((ind, idx) => {
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={ind.name}
                data-cursor="Explore"
                role="button"
                tabIndex={0}
                onClick={() => setHoveredIdx(isHovered ? null : idx)} /* responsive fix: touch equivalent for hover */
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setHoveredIdx(isHovered ? null : idx);
                  }
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                className="py-8 sm:py-10 lg:py-14 min-h-[44px] cursor-pointer group transition-colors duration-300" /* responsive fix */
              >
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 sm:gap-4"> {/* responsive fix */}
                  <h3
                    className={`
                      text-[clamp(1.75rem,5.5vw,4.5rem)] font-display font-extrabold tracking-tight transition-all duration-300 leading-[1.05]
                      ${isHovered ? 'text-[#65A30D] dark:text-[#B6FF3B] sm:translate-x-2' : 'text-slate-900 dark:text-[#F2F2EE] group-hover:text-slate-700 dark:group-hover:text-white/90'}
                    `} /* responsive fix */
                  >
                    {ind.name}
                  </h3>

                  <span className="text-xs font-mono text-slate-400 dark:text-white/40 uppercase group-hover:text-[#65A30D] dark:group-hover:text-[#B6FF3B] transition-colors flex-shrink-0">
                    {ind.tag}
                  </span>
                </div>

                {/* Animated Benefit Subtext */}
                <div
                  className={`
                    overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]
                    ${isHovered ? 'max-h-36 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'}
                  `} /* responsive fix */
                >
                  <p className="text-sm sm:text-base text-slate-600 dark:text-white/70 max-w-xl font-body leading-relaxed">
                    {ind.benefit}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};