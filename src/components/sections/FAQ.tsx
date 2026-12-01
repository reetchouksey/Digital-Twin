import React, { useState } from 'react';
import { FAQS } from '../../data/content';
import { Plus, Minus } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-20 sm:py-28 lg:py-40 px-4 sm:px-8 lg:px-12 pointer-events-none"> {/* responsive fix */}
      <div className="max-w-5xl mx-auto pointer-events-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-widest text-slate-500 dark:text-white/50 uppercase mb-10 sm:mb-16 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]"> {/* responsive fix */}
          <span>[ 011 ] Business FAQ</span>
          <span>{FAQS.length} Common Questions</span>
        </div>

        <h2 className="text-[clamp(1.75rem,5vw,3.75rem)] font-display font-extrabold tracking-tight text-slate-900 dark:text-[#F2F2EE] mb-10 sm:mb-16 leading-[1.05]"> {/* responsive fix */}
          Frequently asked questions.
        </h2>

        {/* Minimal Thin-Line Accordion */}
        <div className="divide-y divide-black/[0.08] dark:divide-white/[0.08] border-b border-black/[0.08] dark:border-white/[0.08]">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={idx} className="py-5 sm:py-8"> {/* responsive fix */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full min-h-[44px] flex items-center justify-between text-left focus:outline-none group gap-4" /* responsive fix */
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span className="text-base sm:text-xl lg:text-2xl font-display font-bold text-slate-900 dark:text-[#F2F2EE] group-hover:text-[#65A30D] dark:group-hover:text-[#B6FF3B] transition-colors pr-2 sm:pr-6"> {/* responsive fix */}
                    {faq.question}
                  </span>
                  <div className="w-11 h-11 sm:w-9 sm:h-9 rounded-full border border-black/10 dark:border-white/10 group-hover:border-[#65A30D] dark:group-hover:border-[#B6FF3B] flex items-center justify-center text-slate-500 dark:text-white/60 group-hover:text-[#65A30D] dark:group-hover:text-[#B6FF3B] transition-all flex-shrink-0"> {/* responsive fix */}
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx}`}
                    className="pt-4 text-sm sm:text-base text-slate-600 dark:text-white/60 font-body leading-relaxed max-w-3xl animate-in fade-in duration-200"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};