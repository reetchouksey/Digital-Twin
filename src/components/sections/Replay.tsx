import React, { useState, useEffect } from 'react';
import { REPLAY_TIMELINE_EVENTS } from '../../data/content';
import { Play, Pause, RotateCcw } from 'lucide-react';

export const Replay: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(6);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.1 * speed;
        return next > 20 ? 0 : next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const currentSeconds = Math.floor(currentTime);
  const activeEvent = REPLAY_TIMELINE_EVENTS.reduce((closest, evt) => {
    const evtSec = parseInt(evt.time.split(':')[1], 10);
    if (evtSec <= currentSeconds) return evt;
    return closest;
  }, REPLAY_TIMELINE_EVENTS[0]);

  const formatTime = (secs: number) => {
    const s = Math.floor(secs % 60);
    return `00:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <section id="replay" className="relative py-20 sm:py-28 lg:py-40 px-4 sm:px-8 lg:px-12 pointer-events-none"> {/* responsive fix */}
      <div className="max-w-6xl mx-auto pointer-events-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase mb-10 sm:mb-16 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]"> {/* responsive fix */}
          <span>[ 007 ] Shift Replay</span>
          <span>Playback: {formatTime(currentTime)} / 00:20</span>
        </div>

        <div className="max-w-4xl">
          <h2 className="text-[clamp(1.75rem,4.5vw,3rem)] font-display font-extrabold tracking-tight text-slate-900 dark:text-[#F2F2EE] mb-6 sm:mb-8 leading-[1.08]"> {/* responsive fix */}
            Review past shifts and delays like a video.
          </h2>

          {/* Timeline Bar & Controls */}
          <div className="p-5 sm:p-8 rounded-2xl bg-white/95 dark:bg-[#121622]/95 backdrop-blur-2xl border border-black/[0.08] dark:border-white/10 shadow-2xl"> {/* responsive fix */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8"> {/* responsive fix */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-3 rounded-full bg-[#B6FF3B] text-[#0A0B0D] hover:bg-[#9EE626] transition-colors shadow-sm" /* responsive fix */
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentTime(0)}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-3 rounded-full border border-black/10 dark:border-white/10 text-slate-700 dark:text-white/70 hover:border-black/30 dark:hover:border-white/30 hover:text-slate-900 dark:hover:text-white transition-colors" /* responsive fix */
                  aria-label="Restart"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSpeed(speed === 1 ? 2 : 1)}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center px-3 py-2 rounded-full border border-black/10 dark:border-white/10 text-xs font-mono text-[#65A30D] dark:text-[#B6FF3B] hover:border-[#65A30D] dark:hover:border-[#B6FF3B]" /* responsive fix */
                >
                  {speed}x
                </button>
              </div>

              <span className="text-xs font-mono text-slate-500 dark:text-white/40 uppercase">Shift Playback Active</span>
            </div>

            {/* Slider */}
            <input
              type="range"
              min="0"
              max="20"
              step="0.1"
              value={currentTime}
              onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
              className="responsive-range w-full h-1 bg-black/10 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#65A30D] dark:accent-[#B6FF3B] mb-4 sm:mb-6" /* responsive fix */
              aria-label="Timeline position"
            />

            {/* Active Incident Event Card */}
            <div className="p-4 sm:p-6 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.06] flex flex-col sm:flex-row items-start justify-between gap-4"> {/* responsive fix */}
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono font-bold text-[#65A30D] dark:text-[#B6FF3B]">
                    {activeEvent.time}
                  </span>
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${activeEvent.type === 'warning'
                      ? 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                      : activeEvent.type === 'recovery' || activeEvent.type === 'success'
                        ? 'bg-[#B6FF3B]/10 text-[#65A30D] dark:text-[#B6FF3B] border border-[#B6FF3B]/20'
                        : 'bg-black/5 dark:bg-white/5 text-slate-600 dark:text-white/60'
                    }`}>
                    {activeEvent.type === 'warning' ? 'Alert' : activeEvent.type === 'recovery' ? 'Resolved' : activeEvent.type === 'success' ? 'Completed' : 'Update'}
                  </span>
                </div>
                <h4 className="font-display font-bold text-base text-slate-900 dark:text-[#F2F2EE] mb-1">
                  {activeEvent.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-white/60 font-body">
                  {activeEvent.desc}
                </p>
              </div>

              <div className="sm:text-right flex-shrink-0"> {/* responsive fix */}
                <span className="text-[11px] font-mono text-slate-400 dark:text-white/40 block">FOCUS AREA</span>
                <span className="text-xs font-mono font-bold text-slate-800 dark:text-white/80">CHARGING BAY</span>
              </div>
            </div>

            {/* Keyframe Markers Strip */}
            <div className="mt-6 grid grid-cols-2 sm:flex sm:justify-between gap-2 text-[11px] font-mono text-slate-400 dark:text-white/40"> {/* responsive fix */}
              <span>00:00 Shift Start</span>
              <span>00:08 Slowdown Alert</span>
              <span>00:15 Flow Re-Routed</span>
              <span>00:20 On Target</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};