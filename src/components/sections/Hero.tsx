import React from 'react';
import { DEMO_URL } from '../../config';
import { MagneticButton } from '../ui/MagneticButton';
import { ArrowUpRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="hero-section-fit relative min-h-[100dvh] flex flex-col justify-between px-4 sm:px-8 lg:px-12 pt-20 sm:pt-28 lg:pt-32 pb-6 sm:pb-12 pointer-events-none"> {/* responsive fix */}
      {/* Top Meta Tag */}
      <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase pointer-events-auto gap-2"> {/* responsive fix */}
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B6FF3B] animate-pulse flex-shrink-0" />
          <span>[ 001 ] Live 3D Operations Platform</span>
        </span>
        <span className="hidden sm:inline whitespace-nowrap">Operations Overview</span>
      </div>

      {/* Center Grand Headline (Framed on Left, leaving Right open for 3D Factory) */}
      <div className="my-auto py-4 sm:py-0 max-w-3xl lg:max-w-4xl pointer-events-auto">
        <h1 className="hero-headline-fit text-[clamp(2.25rem,9.5vw,7.2rem)] font-display font-extrabold tracking-tightest leading-[0.94] lg:leading-[0.92] text-slate-900 dark:text-[#F2F2EE] uppercase select-none"> {/* responsive fix */}
          <span className="block overflow-hidden">
            <span className="inline-block line-mask-inner">See Your</span>
          </span>
          <span className="block overflow-hidden">
            <span className="inline-block line-mask-inner text-outline text-slate-900 dark:text-[#F2F2EE]">Operation.</span>
          </span>
          <span className="block overflow-hidden">
            <span className="inline-block line-mask-inner text-slate-900 dark:text-[#F2F2EE]">Live. In 3D.</span>
          </span>
        </h1>
      </div>

      {/* Bottom Bar: Sub-line Left + CTA & Scroll Cue Right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start md:items-end pt-5 sm:pt-8 border-t border-black/[0.08] dark:border-white/[0.08] pointer-events-auto"> {/* responsive fix */}
        {/* Left Subline (Max 20 words) */}
        <div className="md:col-span-5 text-sm sm:text-base text-slate-600 dark:text-white/70 font-body leading-relaxed">
          See your entire plant, warehouse, or site in a live 3D view. Spot delays early and test decisions before spending capital.
        </div>

        {/* Center CTA */}
        <div className="md:col-span-4 flex items-center md:justify-center">
          <MagneticButton
            variant="lime"
            size="md"
            href={DEMO_URL}
            external
            className="w-full sm:w-auto whitespace-nowrap" /* responsive fix */
          >
            <span>Open Live Demo</span>
            <ArrowUpRight className="w-4 h-4 ml-2" />
          </MagneticButton>
        </div>

        {/* Right Scroll To Explore Cue with Animated Line */}
        <div className="md:col-span-3 flex items-center justify-start md:justify-end gap-3 text-xs font-mono text-slate-500 dark:text-white/50 uppercase tracking-widest whitespace-nowrap"> {/* responsive fix */}
          <span>Scroll to explore</span>
          <div className="w-10 h-[1px] bg-black/20 dark:bg-white/20 relative overflow-hidden">
            <div className="w-4 h-full bg-[#B6FF3B] animate-scanline" />
          </div>
        </div>
      </div>
    </section>
  );
};
