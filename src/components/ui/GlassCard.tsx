import React, { useState, useRef } from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  hudCorners?: boolean;
  hoverEffect?: boolean;
  cursorLabel?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glow = false,
  hudCorners = false,
  hoverEffect = false,
  cursorLabel,
  onClick,
  onMouseEnter,
  onMouseLeave,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => {
    setMousePos(null);
    onMouseLeave?.();
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor={cursorLabel}
      className={`
        relative rounded-2xl p-6 transition-all duration-300 backdrop-blur-md overflow-hidden group
        bg-white/85 text-slate-900 border border-slate-200/90 shadow-md shadow-slate-900/5
        dark:bg-twin-graphite/80 dark:text-twin-white dark:border-white/10 dark:shadow-none
        ${glow ? 'border-sky-500/40 shadow-glow-sm dark:border-twin-cyan/40 dark:shadow-glow-cyan' : ''}
        ${hudCorners ? 'hud-corner' : ''}
        ${hoverEffect ? 'hover:translate-y-[-2px] hover:border-sky-500/50 dark:hover:border-twin-cyan/40 hover:shadow-lg dark:hover:shadow-glow-sm' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {/* Lusion Interactive Spotlight Layer */}
      {mousePos && (
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 opacity-100"
          style={{
            background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 229, 255, 0.12), transparent 75%)`,
          }}
        />
      )}

      {/* Relative content wrapper */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
