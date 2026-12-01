import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hoverText, setHoverText] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  // Position state with lerp
  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Only run on non-touch desktop devices
    if (typeof window === 'undefined') return;
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);

      // Inspect hovered element for interactive triggers
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest('button, a, input, [data-cursor], .glass-panel, .hud-corner');
        if (interactive) {
          setIsHovered(true);
          const customText = interactive.getAttribute('data-cursor');
          setHoverText(customText || null);
        } else {
          setIsHovered(false);
          setHoverText(null);
        }
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    // Smooth lerp loop for the trailing ring
    let animId: number;
    const render = () => {
      // Lerp ring towards mouse with spring easing
      const ease = 0.18;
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
      {/* High-speed Center Dot with mix-blend-difference */}
      <div
        ref={dotRef}
        className="absolute top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-cyan-400 dark:bg-twin-cyan mix-blend-difference pointer-events-none transition-opacity duration-200"
      />

      {/* Elastic Trailing Aura Ring */}
      <div
        ref={ringRef}
        className={`
          absolute top-0 left-0 -ml-5 -mt-5 rounded-full pointer-events-none flex items-center justify-center
          transition-all duration-300 ease-out
          ${isHovered
            ? 'w-16 h-16 -ml-8 -mt-8 bg-cyan-500/15 border border-cyan-400/80 shadow-glow-sm backdrop-blur-[1px]'
            : 'w-10 h-10 border border-cyan-500/50 dark:border-twin-cyan/60'}
        `}
      >
        {hoverText && (
          <span className="text-[9px] font-mono font-bold tracking-widest text-cyan-600 dark:text-twin-cyan uppercase animate-in fade-in duration-200">
            {hoverText}
          </span>
        )}
      </div>
    </div>
  );
};

