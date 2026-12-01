import React, { useRef } from 'react';
import { ANIMATED_CLIPS } from '../../data/content';

export const Gallery: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const renderSimulationSvg = (id: string) => {
    switch (id) {
      case 'factory-clip':
        return (
          <svg className="w-full h-auto aspect-[16/9] bg-slate-100 dark:bg-[#0E1117] rounded-xl p-3 sm:p-4 transition-colors" viewBox="0 0 320 180"> {/* responsive fix */}
            <line x1="20" y1="140" x2="300" y2="140" stroke="#B6FF3B" strokeWidth="1.5" strokeOpacity="0.6" />
            <rect x="50" y="125" width="26" height="15" fill="#B6FF3B" rx="2" className="animate-scanline" />
            <rect x="150" y="125" width="26" height="15" fill="#64748B" rx="2" opacity="0.8" />
            <rect x="230" y="125" width="26" height="15" fill="#B6FF3B" rx="2" opacity="0.8" />
            {/* Center Robot Arm */}
            <circle cx="160" cy="70" r="10" fill="#1C212B" stroke="#B6FF3B" strokeWidth="2" />
            <line x1="160" y1="70" x2="200" y2="40" stroke="#B6FF3B" strokeWidth="3" strokeLinecap="round" />
            <circle cx="200" cy="40" r="4" fill="#334155" />
            <line x1="200" y1="40" x2="220" y2="70" stroke="#B6FF3B" strokeWidth="2.5" />
            <text x="30" y="40" fill="#64748B" fontSize="10" fontFamily="monospace">[ TARGET PACE: ON SCHEDULE ]</text>
          </svg>
        );

      case 'warehouse-clip':
        return (
          <svg className="w-full h-auto aspect-[16/9] bg-slate-100 dark:bg-[#0E1117] rounded-xl p-3 sm:p-4 transition-colors" viewBox="0 0 320 180"> {/* responsive fix */}
            {/* Storage Racks */}
            <rect x="40" y="30" width="50" height="110" fill="#334155" stroke="#94A3B8" strokeWidth="1" strokeOpacity="0.4" />
            <rect x="230" y="30" width="50" height="110" fill="#334155" stroke="#94A3B8" strokeWidth="1" strokeOpacity="0.4" />
            {/* Aisle Path */}
            <line x1="160" y1="20" x2="160" y2="160" stroke="#B6FF3B" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.8" />
            {/* AGV Vehicle */}
            <g transform="translate(148, 65)">
              <rect width="24" height="32" rx="4" fill="#1E2433" stroke="#B6FF3B" strokeWidth="1.5" />
              <circle cx="12" cy="16" r="3" fill="#B6FF3B" className="animate-pulse" />
            </g>
            <text x="40" y="165" fill="#64748B" fontSize="10" fontFamily="monospace">[ WAREHOUSE DISPATCH: ACTIVE ]</text>
          </svg>
        );

      case 'construction-clip':
        return (
          <svg className="w-full h-auto aspect-[16/9] bg-slate-100 dark:bg-[#0E1117] rounded-xl p-3 sm:p-4 transition-colors" viewBox="0 0 320 180"> {/* responsive fix */}
            <line x1="20" y1="150" x2="300" y2="150" stroke="#94A3B8" strokeWidth="1" strokeOpacity="0.5" />
            {/* Crane Mast */}
            <line x1="80" y1="150" x2="80" y2="30" stroke="#B6FF3B" strokeWidth="2.5" />
            <line x1="50" y1="40" x2="220" y2="40" stroke="#B6FF3B" strokeWidth="2" />
            {/* Beam Hoist */}
            <line x1="180" y1="40" x2="180" y2="85" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
            <rect x="155" y="85" width="50" height="7" fill="#B6FF3B" rx="1" />
            <text x="30" y="22" fill="#64748B" fontSize="10" fontFamily="monospace">[ SITE SAFETY ZONES: CLEAR ]</text>
          </svg>
        );

      case 'hospital-clip':
        return (
          <svg className="w-full h-auto aspect-[16/9] bg-slate-100 dark:bg-[#0E1117] rounded-xl p-3 sm:p-4 transition-colors" viewBox="0 0 320 180"> {/* responsive fix */}
            <rect x="30" y="35" width="70" height="40" rx="3" fill="#334155" stroke="#B6FF3B" strokeWidth="1" strokeOpacity="0.6" />
            <rect x="130" y="35" width="70" height="40" rx="3" fill="#334155" stroke="#94A3B8" strokeWidth="1" strokeOpacity="0.4" />
            <rect x="230" y="35" width="60" height="90" rx="3" fill="#334155" stroke="#B6FF3B" strokeWidth="1" strokeOpacity="0.6" />
            <path d="M 100 55 L 130 55" stroke="#B6FF3B" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M 200 55 L 230 55" stroke="#B6FF3B" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="115" cy="55" r="3" fill="#B6FF3B" className="animate-ping" />
            <text x="30" y="155" fill="#64748B" fontSize="10" fontFamily="monospace">[ PATIENT WAIT TIMES: REDUCED ]</text>
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <section id="gallery" className="relative py-20 sm:py-28 lg:py-40 px-4 sm:px-8 lg:px-12 pointer-events-none"> {/* responsive fix */}
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase mb-10 sm:mb-16 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]"> {/* responsive fix */}
          <span>[ 008 ] Built For Your Operations</span>
          <span>4 Operational Views</span>
        </div>

        <h2 className="text-[clamp(1.75rem,5vw,3.75rem)] font-display font-extrabold tracking-tight text-slate-900 dark:text-[#F2F2EE] mb-8 sm:mb-12 leading-[1.05]"> {/* responsive fix */}
          See every part of your business in clear motion.
        </h2>

        {/* Horizontal Scroll Gallery Container */}
        <div
          ref={scrollRef}
          data-cursor="Drag"
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 sm:pb-8 touch-pan-x snap-x snap-mandatory scrollbar-none cursor-grab active:cursor-grabbing select-none" /* responsive fix */
        >
          {ANIMATED_CLIPS.map((clip) => (
            <div
              key={clip.id}
              className="flex-shrink-0 w-[82vw] max-w-[300px] sm:w-[360px] sm:max-w-none md:w-[380px] snap-start p-5 sm:p-6 rounded-2xl bg-white/90 dark:bg-[#11141D]/90 backdrop-blur-md border border-black/[0.08] dark:border-white/10 hover:border-[#65A30D] dark:hover:border-[#B6FF3B]/50 transition-colors shadow-lg" /* responsive fix */
            >
              <div className="text-[10px] font-mono text-[#65A30D] dark:text-[#B6FF3B] font-bold mb-2 uppercase">{clip.category}</div>
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-[#F2F2EE] mb-4">{clip.title}</h3>

              {/* Code-Generated SVG Simulation */}
              <div className="mb-4 overflow-hidden rounded-xl border border-black/5 dark:border-white/5">
                {renderSimulationSvg(clip.id)}
              </div>

              <p className="text-xs text-slate-600 dark:text-white/60 font-body leading-relaxed">{clip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};