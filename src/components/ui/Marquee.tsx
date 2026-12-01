import React from 'react';

interface MarqueeProps {
  text?: string;
  speed?: number;
  outline?: boolean;
}

export const Marquee: React.FC<MarqueeProps> = ({
  text = 'MONITOR / PLAN / REPLAY / IMPROVE',
  speed = 25,
  outline = true,
}) => {
  const repeated = Array.from({ length: 6 }, () => text);

  return (
    <div className="relative w-full overflow-hidden py-10 select-none border-y border-black/[0.08] dark:border-white/[0.08]">
      <div
        className="flex whitespace-nowrap animate-marquee"
        style={{ animationDuration: `${speed}s` }}
      >
        {repeated.map((item, idx) => (
          <span
            key={idx}
            className={`
              inline-block text-[clamp(2.5rem,8vw,8rem)] font-display font-extrabold tracking-tight px-4 sm:px-6
              ${outline ? 'text-outline text-slate-400/50 dark:text-white/30 hover:text-slate-900 dark:hover:text-white transition-colors duration-500' : 'text-slate-400 dark:text-white/40'}
            `} /* responsive fix */
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

