import React, { useState } from 'react';
import { DEMO_URL, APP_NAME } from '../../config';
import { MagneticButton } from '../ui/MagneticButton';
import { ArrowUpRight, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: 'Capabilities', href: '#what-we-do' },
    { label: 'Operations', href: '#live-monitoring' },
    { label: 'Setup', href: '#how-model-is-built' },
    { label: 'Planning', href: '#what-if' },
    { label: 'Roadmap', href: '#how-it-works' },
    { label: 'Industries', href: '#use-cases' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 lg:px-12 py-3 sm:py-5 lg:py-6 pt-[max(0.75rem,env(safe-area-inset-top))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] flex items-center justify-between pointer-events-none"> {/* responsive fix */}
        {/* Brand Wordmark */}
        <a
          href="#"
          className="text-lg sm:text-xl font-display font-extrabold tracking-tight text-[#F2F2EE] hover:text-[#B6FF3B] transition-colors pointer-events-auto min-h-[44px] inline-flex items-center" /* responsive fix */
        >
          {APP_NAME}
        </a>

        {/* Center Minimal Desktop Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7 pointer-events-auto text-xs font-mono tracking-wider text-white/70"> {/* responsive fix */}
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#B6FF3B] transition-colors uppercase py-2 whitespace-nowrap" /* responsive fix */
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA & Mobile Toggle */}
        <div className="flex items-center gap-3 sm:gap-4 pointer-events-auto">
          <MagneticButton
            variant="lime"
            size="sm"
            href={DEMO_URL}
            external
            className="hidden sm:inline-flex whitespace-nowrap"
          >
            <span>Open Live Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </MagneticButton>

          {/* Mobile Full-Screen Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden px-3.5 py-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-white/20 text-[#F2F2EE] hover:border-[#B6FF3B] transition-colors font-mono text-xs uppercase" /* responsive fix */
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : 'Menu'}
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 h-[100dvh] z-50 bg-[#0A0B0D] text-[#F2F2EE] flex flex-col justify-between p-6 sm:p-12 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] overflow-y-auto animate-in fade-in duration-300"> {/* responsive fix */}
          <div className="flex items-center justify-between pb-4 sm:pb-6 border-b border-white/10">
            <span className="font-display font-extrabold text-xl text-[#F2F2EE]">{APP_NAME}</span>
            <button
              onClick={() => setMenuOpen(false)}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-white/20 text-[#F2F2EE]" /* responsive fix */
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-3 sm:gap-5 my-auto py-4"> {/* responsive fix */}
            {links.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-2xl sm:text-4xl md:text-5xl font-display font-extrabold hover:text-[#B6FF3B] transition-colors uppercase flex items-center justify-between group min-h-[44px]" /* responsive fix */
              >
                <span>{link.label}</span>
                <span className="text-xs font-mono text-white/40 group-hover:text-[#B6FF3B]">
                  [ 00{idx + 1} ]
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="text-xs font-mono text-white/40 uppercase">
              Real Operations &rarr; Live 3D View
            </div>
            <MagneticButton
              variant="lime"
              size="md"
              href={DEMO_URL}
              external
              className="w-full sm:w-auto"
            >
              <span>Launch Live Demo</span>
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </MagneticButton>
          </div>
        </div>
      )}
    </>
  );
};