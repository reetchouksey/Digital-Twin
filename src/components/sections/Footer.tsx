import React from 'react';
import { DEMO_URL, APP_NAME } from '../../config';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#EBEEE8] dark:bg-[#0A0B0D] text-slate-600 dark:text-white/60 text-xs font-mono pt-16 sm:pt-24 pb-[max(3rem,env(safe-area-inset-bottom))] px-4 sm:px-8 lg:px-12 border-t border-black/[0.08] dark:border-white/[0.08] pointer-events-auto transition-colors duration-500"> {/* responsive fix */}
      <div className="max-w-7xl mx-auto">
        {/* Top 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-16 sm:mb-24"> {/* responsive fix */}
          <div className="space-y-4">
            <div className="text-sm font-display font-extrabold text-slate-900 dark:text-[#F2F2EE] uppercase">
              {APP_NAME}
            </div>
            <p className="text-xs text-slate-500 dark:text-white/50 font-body leading-relaxed max-w-xs">
              Live 3D virtual counterparts for manufacturing, logistics and infrastructure projects.
            </p>
            <div>
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-0 text-xs text-[#65A30D] dark:text-[#B6FF3B] hover:underline uppercase font-bold" /* responsive fix */
              >
                <span>Launch Interactive Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div>
            <div className="text-slate-900 dark:text-[#F2F2EE] uppercase mb-3 sm:mb-4 font-bold">Platform</div>
            <ul className="space-y-1 sm:space-y-2 text-slate-500 dark:text-white/50 uppercase">
              <li><a href="#what-we-do" className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-[#65A30D] dark:hover:text-[#B6FF3B]">Live Overview</a></li> {/* responsive fix */}
              <li><a href="#how-model-is-built" className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-[#65A30D] dark:hover:text-[#B6FF3B]">Dedicated Setup</a></li> {/* responsive fix */}
              <li><a href="#what-if" className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-[#65A30D] dark:hover:text-[#B6FF3B]">Scenario Planning</a></li> {/* responsive fix */}
              <li><a href="#replay" className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-[#65A30D] dark:hover:text-[#B6FF3B]">Shift Replay</a></li> {/* responsive fix */}
              <li><a href="#gallery" className="inline-flex items-center min-h-[44px] lg:min-h-0 hover:text-[#65A30D] dark:hover:text-[#B6FF3B]">Operations Gallery</a></li> {/* responsive fix */}
            </ul>
          </div>

          <div>
            <div className="text-slate-900 dark:text-[#F2F2EE] uppercase mb-4 font-bold">Industries</div>
            <ul className="space-y-2 text-slate-500 dark:text-white/50 uppercase">
              <li><span>Manufacturing</span></li>
              <li><span>Logistics</span></li>
              <li><span>Construction</span></li>
              <li><span>Healthcare</span></li>
            </ul>
          </div>

          <div>
            <div className="text-slate-900 dark:text-[#F2F2EE] uppercase mb-4 font-bold">Business Outcomes</div>
            <ul className="space-y-2 text-slate-500 dark:text-white/50 uppercase">
              <li><span>Reduce Downtime</span></li>
              <li><span>Faster Decisions</span></li>
              <li><span>Safe Planning</span></li>
              <li><span>Team Alignment</span></li>
            </ul>
          </div>
        </div>

        {/* Huge Architectural Wordmark */}
        <div className="overflow-hidden py-6 sm:py-8 my-6 sm:my-8 border-y border-black/[0.08] dark:border-white/[0.08] select-none">
          <div className="text-[clamp(2.5rem,13vw,11rem)] font-display font-extrabold tracking-tightest leading-none text-black/[0.05] dark:text-white/[0.06] hover:text-black/[0.1] dark:hover:text-white/[0.12] transition-colors uppercase whitespace-nowrap"> {/* responsive fix */}
            {APP_NAME}
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 text-[11px] text-slate-500 dark:text-white/40 uppercase tracking-widest">
          <div>
            &copy; {currentYear} {APP_NAME}. Built by Netlink.
          </div>
          <div className="text-amber-600 dark:text-amber-400/80 font-bold">
            Values on this page are illustrative.
          </div>
        </div>
      </div>
    </footer>
  );
};