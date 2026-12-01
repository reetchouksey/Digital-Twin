import React from 'react';
import { SIMULATION_PRESETS } from '../../data/content';
import { Zap, Users, AlertTriangle } from 'lucide-react';

interface WhatIfProps {
  conveyorSpeed: number;
  onConveyorSpeedChange: (speed: number) => void;
  workers: number;
  onWorkersChange: (workers: number) => void;
  downtime: number;
  onDowntimeChange: (downtime: number) => void;
}

export const WhatIf: React.FC<WhatIfProps> = ({
  conveyorSpeed,
  onConveyorSpeedChange,
  workers,
  onWorkersChange,
  downtime,
  onDowntimeChange,
}) => {
  const estimatedThroughput = Math.round(
    482 * (conveyorSpeed * 0.7 + 0.3) * (workers / 6) * (1 - downtime / 100)
  );

  const efficiency = Math.max(45, Math.min(99, Math.round(96 - downtime * 1.5 + (conveyorSpeed > 2 ? -8 : 0))));

  return (
    <section id="what-if" className="relative py-20 sm:py-28 lg:py-40 px-4 sm:px-8 lg:px-12 pointer-events-none"> {/* responsive fix */}
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase mb-10 sm:mb-16 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]"> {/* responsive fix */}
          <span>[ 006 ] Business Planning</span>
          <span className="text-amber-500 dark:text-amber-400 flex items-center gap-2 font-bold">
            <AlertTriangle className="w-3.5 h-3.5" />
            Interactive Scenario Planner
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"> {/* responsive fix */}
          {/* Sliders Column (Left) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <h2 className="text-[clamp(1.75rem,4.5vw,3rem)] font-display font-extrabold tracking-tight text-slate-900 dark:text-[#F2F2EE] leading-[1.08]"> {/* responsive fix */}
              Test staffing, speed, and shift decisions before spending a dollar.
            </h2>

            {/* Presets */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-xs font-mono text-slate-500 dark:text-white/40 self-center mr-2">PRESETS:</span>
              {SIMULATION_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onConveyorSpeedChange(preset.speed);
                    onWorkersChange(preset.workers);
                    onDowntimeChange(preset.downtime);
                  }}
                  className="px-3.5 py-2 min-h-[44px] lg:min-h-[30px] lg:py-1 lg:px-3 rounded-full text-xs font-mono border border-black/10 dark:border-white/10 text-slate-700 dark:text-white/70 hover:border-[#65A30D] dark:hover:border-[#B6FF3B] hover:text-[#65A30D] dark:hover:text-[#B6FF3B] bg-white/50 dark:bg-transparent transition-colors" /* responsive fix */
                >
                  {preset.name}
                </button>
              ))}
            </div>

            {/* Sliders */}
            <div className="space-y-3 sm:space-y-5 pt-2 sm:pt-4"> {/* responsive fix */}
              {/* Slider 1 */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-700 dark:text-white/70 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#65A30D] dark:text-[#B6FF3B]" /> Production Line Pace
                  </span>
                  <span className="text-[#65A30D] dark:text-[#B6FF3B] font-bold">{conveyorSpeed.toFixed(1)}x pace</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.5"
                  step="0.1"
                  value={conveyorSpeed}
                  onChange={(e) => onConveyorSpeedChange(parseFloat(e.target.value))}
                  className="responsive-range w-full h-1 bg-black/10 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#65A30D] dark:accent-[#B6FF3B]" /* responsive fix */
                  aria-label="Production Line Pace"
                />
              </div>

              {/* Slider 2 */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-700 dark:text-white/70 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#65A30D] dark:text-[#B6FF3B]" /> Shift Staffing
                  </span>
                  <span className="text-[#65A30D] dark:text-[#B6FF3B] font-bold">{workers} staff</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="12"
                  step="1"
                  value={workers}
                  onChange={(e) => onWorkersChange(parseInt(e.target.value, 10))}
                  className="responsive-range w-full h-1 bg-black/10 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#65A30D] dark:accent-[#B6FF3B]" /* responsive fix */
                  aria-label="Shift Staffing"
                />
              </div>

              {/* Slider 3 */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-slate-700 dark:text-white/70 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" /> Planned Delay Buffer
                  </span>
                  <span className="text-amber-500 dark:text-amber-400 font-bold">{downtime}% downtime</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="25"
                  step="1"
                  value={downtime}
                  onChange={(e) => onDowntimeChange(parseInt(e.target.value, 10))}
                  className="responsive-range w-full h-1 bg-black/10 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-500 dark:accent-amber-400" /* responsive fix */
                  aria-label="Planned Delay Buffer"
                />
              </div>
            </div>
          </div>

          {/* Big Calculated Output (Right) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white/95 dark:bg-[#121622]/95 backdrop-blur-2xl border border-black/[0.08] dark:border-white/10 text-left shadow-2xl"> {/* responsive fix */}
            <div className="text-xs font-mono text-slate-500 dark:text-white/40 uppercase mb-2">Projected Hourly Output [SAMPLE]</div>
            <div className="text-[clamp(2.75rem,6vw,4.5rem)] font-display font-extrabold tracking-tight text-slate-900 dark:text-[#F2F2EE] leading-none"> {/* responsive fix */}
              {estimatedThroughput}
              <span className="text-xl font-mono text-[#65A30D] dark:text-[#B6FF3B] block sm:inline sm:ml-2">units/hr</span>
            </div>

            <div className="mt-8 pt-6 border-t border-black/[0.08] dark:border-white/[0.08] flex justify-between items-center text-xs font-mono">
              <span className="text-slate-600 dark:text-white/50">Target Utilization:</span>
              <span className="font-bold text-slate-900 dark:text-[#F2F2EE]">{efficiency}%</span>
            </div>

            <p className="mt-4 text-[11px] font-mono text-slate-500 dark:text-white/40 leading-relaxed">
              Adjusting line pace above updates projected shift capacity and speeds up the live 3D floor preview.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};