import React from 'react';
import { DEMO_URL } from '../../config';
import { MagneticButton } from '../ui/MagneticButton';
import { ArrowUpRight } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="relative min-h-[80dvh] sm:min-h-[90dvh] flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-32 pointer-events-none"> {/* responsive fix */}
      {/* Top Meta */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase pointer-events-auto"> {/* responsive fix */}
        <span>[ 012 ] Get Started</span>
        <span className="text-[#65A30D] dark:text-[#B6FF3B] font-bold">Live Preview Ready</span>
      </div>

      {/* Giant Central Headline & CTA */}
      <div className="my-auto py-8 max-w-5xl pointer-events-auto text-left">
        <h2 className="text-[clamp(2.25rem,8.5vw,7.5rem)] font-display font-extrabold tracking-tightest leading-[0.94] lg:leading-[0.92] text-slate-900 dark:text-[#F2F2EE] uppercase mb-8 sm:mb-12"> {/* responsive fix */}
          Let's mirror your operation.
        </h2>

        <div>
          <MagneticButton
            variant="lime"
            size="lg"
            href={DEMO_URL}
            external
            className="w-full sm:w-auto text-sm sm:text-lg px-8 sm:px-10 py-4 sm:py-5" /* responsive fix */
          >
            <span>Open Live Demo</span>
            <ArrowUpRight className="w-5 h-5 ml-2" />
          </MagneticButton>
        </div>
      </div>

      {/* Bottom Notes */}
      <div className="pt-8 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono text-slate-500 dark:text-white/40 uppercase tracking-widest pointer-events-auto">
        <span>Zero installation required</span>
        <span>Runs directly in your browser</span>
      </div>
    </section>
  );
};