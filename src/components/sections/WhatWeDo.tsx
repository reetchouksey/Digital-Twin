import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface WhatWeDoProps {
  onHoverCapability?: (id: string | null) => void;
}

export const WhatWeDo: React.FC<WhatWeDoProps> = ({ onHoverCapability }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const capabilities = [
    {
      num: '01',
      title: 'Instant Breakdown & Stoppage Alerts',
      desc: 'Stop small delays from halting an entire shift. The moment a station overheats, slows down, or stops, it flashes red in 3D and alerts your floor supervisors right away.',
      machineId: 'm1',
    },
    {
      num: '02',
      title: 'Risk-Free "What-If" Planning',
      desc: 'Test higher production targets, staffing adjustments, and maintenance schedules virtually before committing time, budget, or floor resources.',
      machineId: 'm2',
    },
    {
      num: '03',
      title: 'Shift & Incident Replay',
      desc: 'Rewind any past shift like a video to see exactly how delays started, eliminate guesswork in reviews, and prevent repeat bottlenecks.',
      machineId: 'm6',
    },
    {
      num: '04',
      title: 'Visual Stakeholder Briefings',
      desc: 'Turn complex operational plans into clear, interactive 3D walkthroughs that executives, planners, and floor teams understand immediately.',
      machineId: 'm3',
    },
  ];

  return (
    <section id="what-we-do" className="relative py-20 sm:py-28 lg:py-40 px-4 sm:px-8 lg:px-12 pointer-events-none"> {/* responsive fix */}
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase mb-10 sm:mb-16 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]"> {/* responsive fix */}
          <span>[ 003 ] Business Capabilities</span>
          <span>4 Core Outcomes</span>
        </div>

        {/* 4 Large Numbered Rows */}
        <div className="divide-y divide-black/[0.08] dark:divide-white/[0.08] border-b border-black/[0.08] dark:border-white/[0.08]">
          {capabilities.map((cap, idx) => {
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={cap.num}
                data-cursor="View"
                role="button"
                tabIndex={0}
                onClick={() => { /* responsive fix: touch-friendly toggle equivalent to hover */
                  const next = isHovered ? null : idx;
                  setHoveredIdx(next);
                  onHoverCapability?.(next !== null ? cap.machineId : null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const next = isHovered ? null : idx;
                    setHoveredIdx(next);
                    onHoverCapability?.(next !== null ? cap.machineId : null);
                  }
                }}
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  onHoverCapability?.(cap.machineId);
                }}
                onMouseLeave={() => {
                  setHoveredIdx(null);
                  onHoverCapability?.(null);
                }}
                className="py-8 sm:py-10 lg:py-14 min-h-[44px] transition-all duration-300 cursor-pointer group" /* responsive fix */
              >
                <div className="flex items-start sm:items-baseline justify-between gap-4 sm:gap-6"> {/* responsive fix */}
                  {/* Left: Number + Giant Title */}
                  <div className="flex items-baseline gap-4 sm:gap-6 lg:gap-10 min-w-0"> {/* responsive fix */}
                    <span className="font-mono text-xs sm:text-sm text-slate-400 dark:text-white/40 group-hover:text-[#65A30D] dark:group-hover:text-[#B6FF3B] transition-colors whitespace-nowrap flex-shrink-0">
                      [ {cap.num} ]
                    </span>
                    <h3 className="text-[clamp(1.45rem,4.4vw,3.75rem)] font-display font-bold tracking-tight text-slate-900 dark:text-[#F2F2EE] group-hover:text-[#65A30D] dark:group-hover:text-[#B6FF3B] sm:group-hover:translate-x-2 transition-all duration-300 leading-[1.08]"> {/* responsive fix */}
                      {cap.title}
                    </h3>
                  </div>

                  {/* Right Arrow */}
                  <div className="flex items-center flex-shrink-0"> {/* responsive fix */}
                    <div className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-black/10 dark:border-white/10 group-hover:border-[#65A30D] dark:group-hover:border-[#B6FF3B] flex items-center justify-center text-slate-400 dark:text-white/40 group-hover:text-[#65A30D] dark:group-hover:text-[#B6FF3B] transition-all duration-300"> {/* responsive fix */}
                      <ArrowUpRight className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'rotate-45' : ''} group-hover:translate-x-0.5 group-hover:-translate-y-0.5`} />
                    </div>
                  </div>
                </div>

                {/* Expanded Description on Hover or Tap */}
                <div
                  className={`
                    overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]
                    ${isHovered ? 'max-h-48 opacity-100 mt-4 sm:mt-6' : 'max-h-0 opacity-0 mt-0'}
                  `} /* responsive fix */
                >
                  <p className="text-sm sm:text-base text-slate-600 dark:text-white/70 max-w-2xl font-body leading-relaxed sm:ml-14 lg:ml-20"> {/* responsive fix */}
                    {cap.desc}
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
