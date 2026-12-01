import React, { useState } from 'react';
import { MapPin, Layers, Users, BarChart3, CheckCircle2, UserCheck } from 'lucide-react';

interface ModelConstructionProps {
  activeStage?: number;
  onSelectStage?: (stage: number) => void;
}

export const ModelConstruction: React.FC<ModelConstructionProps> = ({
  activeStage = 0,
  onSelectStage,
}) => {
  const [currentStage, setCurrentStage] = useState(activeStage);

  const stages = [
    {
      num: '01',
      title: 'Site Walk & Layout Capture',
      role: 'Operations & Site Specialists',
      headline: 'Mapping your real floor without halting production',
      desc: 'Our specialists capture your facility layout, stations, walkways, and staging areas quickly on-site, with zero interruption to active shifts or customer deliveries.',
      specs: ['Accurate floor layout & walkways', 'Zero disruption to daily shifts', 'Clear spacing & safety zones mapped'],
      icon: <MapPin className="w-5 h-5 text-[#B6FF3B]" />,
      pill: 'CAPTURE',
    },
    {
      num: '02',
      title: 'Custom 3D Model Creation',
      role: '3D Design Team',
      headline: 'A clean, lightweight model anyone can open',
      desc: 'We turn facility blueprints into an intuitive, fast-loading 3D view that opens smoothly in any standard browser, built for executives, plant managers, and floor leads.',
      specs: ['Opens in any standard office browser', 'Clear visual view for non-technical teams', 'Matched to your facility layout'],
      icon: <Layers className="w-5 h-5 text-[#B6FF3B]" />,
      pill: 'BUILD',
    },
    {
      num: '03',
      title: 'Workflow & Shift Setup',
      role: 'Operations Analysts',
      headline: 'Bringing schedules, staffing, and flows to life',
      desc: 'We configure how materials move between stations, how teams staff each area, and how shift schedules run so the 3D view reflects your true business rhythm.',
      specs: ['Realistic shift & staffing flows', 'Accurate pace & target rules', 'Built-in bottleneck visibility'],
      icon: <Users className="w-5 h-5 text-[#B6FF3B]" />,
      pill: 'MODEL',
    },
    {
      num: '04',
      title: 'Live Business Data Sync',
      role: 'Implementation Leads',
      headline: 'Connecting your existing tools and reports',
      desc: 'We link your existing plant trackers, schedules, and alert channels so every output count, status change, and delay updates automatically in real time.',
      specs: ['Works with your existing software', 'Automatic live status updates', 'Dedicated onboarding & team training'],
      icon: <BarChart3 className="w-5 h-5 text-[#B6FF3B]" />,
      pill: 'CONNECT',
    },
  ];

  const handleStageClick = (idx: number) => {
    setCurrentStage(idx);
    onSelectStage?.(idx);
  };

  const active = stages[currentStage];

  return (
    <section id="how-model-is-built" className="relative py-20 sm:py-28 lg:py-40 px-4 sm:px-8 lg:px-12 pointer-events-none"> {/* responsive fix */}
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase mb-10 sm:mb-16 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]"> {/* responsive fix */}
          <span>[ 005 ] Dedicated Setup</span>
          <span className="text-[#65A30D] dark:text-[#B6FF3B] flex items-center gap-2 font-bold">
            <UserCheck className="w-4 h-4" />
            Done-With-You Onboarding
          </span>
        </div>

        <div className="max-w-4xl mb-10 sm:mb-16"> {/* responsive fix */}
          <h2 className="text-[clamp(2rem,6vw,4.5rem)] font-display font-extrabold tracking-tight text-slate-900 dark:text-[#F2F2EE] uppercase leading-[0.98] mb-5 sm:mb-6"> {/* responsive fix */}
            How your 3D twin is built.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-white/70 font-body leading-relaxed">
            Your team does not need 3D expertise or extra workload. Our specialists map your floor, build your visual replica, and connect your daily metrics in four clear steps.
          </p>
        </div>

        {/* 4 Stage Interactive Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12"> {/* responsive fix */}
          {stages.map((stg, idx) => {
            const isSelected = currentStage === idx;
            return (
              <button
                key={stg.num}
                type="button"
                onClick={() => handleStageClick(idx)}
                className={`
                  p-4 sm:p-5 min-h-[44px] rounded-2xl text-left transition-all duration-300 border
                  ${isSelected
                    ? 'bg-slate-100 dark:bg-white/[0.08] border-[#65A30D] dark:border-[#B6FF3B] shadow-md dark:shadow-[0_0_20px_rgba(182,255,59,0.15)]'
                    : 'bg-white/70 dark:bg-white/[0.02] border-black/[0.08] dark:border-white/[0.08] hover:border-black/20 dark:hover:border-white/20'}
                `} /* responsive fix */
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-mono font-bold ${isSelected ? 'text-[#65A30D] dark:text-[#B6FF3B]' : 'text-slate-400 dark:text-white/40'}`}>
                    [ {stg.num} ]
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-slate-600 dark:text-white/60">
                    {stg.pill}
                  </span>
                </div>
                <h4 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-[#F2F2EE] leading-snug">
                  {stg.title}
                </h4>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Spotlight Detail Card */}
        <div className="p-5 sm:p-8 lg:p-12 rounded-3xl bg-white/85 dark:bg-[#11141A]/90 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.1] shadow-xl"> {/* responsive fix */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"> {/* responsive fix */}
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/10 flex items-center justify-center">
                  {active.icon}
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-white/50 uppercase">Dedicated Team</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-[#F2F2EE]">{active.role}</div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-[#F2F2EE] leading-tight mb-3">
                  {active.headline}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-white/70 font-body leading-relaxed">
                  {active.desc}
                </p>
              </div>

              {/* Business Outcomes checklist */}
              <div className="space-y-2.5 pt-4 border-t border-black/[0.08] dark:border-white/[0.08] font-mono text-xs">
                {active.specs.map((spec, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-slate-700 dark:text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-[#65A30D] dark:text-[#B6FF3B] flex-shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Schematic Visual Diagram */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-50 dark:bg-[#0A0C10] border border-black/[0.06] dark:border-white/[0.06]">
              <div className="text-[11px] font-mono text-slate-400 dark:text-white/40 uppercase mb-4 flex items-center justify-between">
                <span>Facility Mapping Preview</span>
                <span className="text-[#65A30D] dark:text-[#B6FF3B] font-bold">3D VIEW READY</span>
              </div>

              {/* Visual Diagram of Specialists Building the 3D Facility Model */}
              <svg className="w-full h-auto max-h-56 rounded-xl bg-white dark:bg-[#07080B] p-3 border border-black/5 dark:border-white/5" viewBox="0 0 320 200"> {/* responsive fix */}
                {/* Floor Guide Lines */}
                <path d="M 20 160 L 300 160" stroke="#B6FF3B" strokeWidth="1.5" strokeOpacity="0.5" />
                <path d="M 40 160 L 80 100 L 240 100 L 280 160" fill="none" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />

                {/* Station Being Modeled */}
                <rect x="110" y="70" width="100" height="75" fill="#1E2433" stroke="#B6FF3B" strokeWidth="2" rx="4" />
                <rect x="130" y="45" width="60" height="25" fill="#334155" stroke="#B6FF3B" strokeWidth="1.5" rx="2" />
                {/* Status Beacon */}
                <circle cx="160" cy="35" r="4" fill="#B6FF3B" className="animate-ping" />

                {/* Alignment Guide Lines */}
                <line x1="50" y1="90" x2="110" y2="70" stroke="#B6FF3B" strokeWidth="1.5" strokeDasharray="4 2" />
                <line x1="50" y1="90" x2="110" y2="145" stroke="#B6FF3B" strokeWidth="1.5" strokeDasharray="4 2" />

                {/* Specialist 1 (Left holding tablet) */}
                <g transform="translate(45, 95)">
                  <circle cx="0" cy="0" r="8" fill="#1E2433" stroke="#B6FF3B" strokeWidth="1.5" />
                  <rect x="-2" y="-2" width="6" height="3" fill="#B6FF3B" />
                  <rect x="-6" y="8" width="12" height="18" fill="#334155" rx="2" />
                  <rect x="6" y="14" width="8" height="6" fill="#B6FF3B" rx="1" />
                </g>

                {/* Specialist 2 (Right reviewing layout) */}
                <g transform="translate(255, 110)">
                  <circle cx="0" cy="0" r="8" fill="#1E2433" stroke="#B6FF3B" strokeWidth="1.5" />
                  <rect x="-4" y="-2" width="6" height="3" fill="#B6FF3B" />
                  <rect x="-6" y="8" width="12" height="18" fill="#334155" rx="2" />
                </g>

                {/* Clear Business Labels */}
                <text x="30" y="30" fill="#64748B" fontSize="10" fontFamily="monospace">[ FLOOR LAYOUT MAPPING: STATION 01 ]</text>
                <text x="30" y="185" fill="#B6FF3B" fontSize="9" fontFamily="monospace">PRODUCTION FLOW VERIFIED</text>
              </svg>

              <div className="mt-4 text-[11px] font-mono text-slate-500 dark:text-white/50 text-center">
                Our team handles the entire setup, so your team simply logs in.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
