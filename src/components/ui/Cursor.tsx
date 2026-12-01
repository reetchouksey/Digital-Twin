import React, { useEffect, useRef, useState } from 'react';

export const Cursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest('button, a, input, [data-cursor], [role="button"]');
        if (interactive) {
          setIsHovered(true);
          const label = interactive.getAttribute('data-cursor');
          setHoverLabel(label || null);
        } else {
          setIsHovered(false);
          setHoverLabel(null);
        }
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let animId: number;
    const render = () => {
      const ease = 0.16;
      ring.current.x += (mouse.current.x - ring.current.x) * ease;
      ring.current.y += (mouse.current.y - ring.current.y) * ease;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0)`;
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden hidden md:block">
      {/* Precision Lime Center Dot */}
      <div
        ref={dotRef}
        className="absolute top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-[#B6FF3B] mix-blend-difference pointer-events-none"
      />

      {/* Elastic Follower Ring with Word Pill Expansion */}
      <div
        ref={ringRef}
        className={`
          absolute top-0 left-0 -ml-5 -mt-5 rounded-full pointer-events-none flex items-center justify-center
          transition-all duration-300 ease-out
          ${hoverLabel
            ? 'w-20 h-20 -ml-10 -mt-10 bg-[#B6FF3B]/10 border border-[#B6FF3B] backdrop-blur-[2px] shadow-[0_0_20px_rgba(182,255,59,0.3)]'
            : isHovered
            ? 'w-14 h-14 -ml-7 -mt-7 bg-[#B6FF3B]/10 border border-[#B6FF3B]/70'
            : 'w-10 h-10 border border-[#B6FF3B]/40'}
        `}
      >
        {hoverLabel && (
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#B6FF3B] uppercase">
            {hoverLabel}
          </span>
        )}
      </div>
    </div>
  );
};

