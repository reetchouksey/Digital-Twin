import React, { useRef, useState } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
  variant?: 'lime' | 'outline' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  external = false,
  onClick,
  className = '',
  variant = 'lime',
  size = 'md',
}) => {
  const buttonRef = useRef<HTMLElement | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.28;
    const y = (clientY - (top + height / 2)) * 0.28;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const sizeClasses = {
    sm: 'text-xs px-4 py-2.5 min-h-[44px] lg:min-h-[36px] lg:py-2 gap-1.5', /* responsive fix */
    md: 'text-xs sm:text-sm px-6 py-3 min-h-[44px] gap-2', /* responsive fix */
    lg: 'text-sm sm:text-base px-8 py-4 min-h-[48px] gap-2.5', /* responsive fix */
  }[size];

  const variantClasses = {
    lime: 'bg-[#B6FF3B] text-[#0A0B0D] font-bold hover:bg-[#9EE626] shadow-[0_0_25px_rgba(182,255,59,0.25)] hover:shadow-[0_0_35px_rgba(182,255,59,0.45)]',
    outline: 'bg-transparent text-[#F2F2EE] border border-white/20 hover:border-[#B6FF3B] hover:text-[#B6FF3B]',
    subtle: 'bg-white/5 text-[#F2F2EE] border border-white/10 hover:border-white/30',
  }[variant];

  const baseClasses = `
    inline-flex items-center justify-center rounded-full font-mono uppercase tracking-wider
    transition-colors duration-200 select-none cursor-pointer focus:outline-none
    ${sizeClasses} ${variantClasses} ${className}
  `;

  const inlineStyle = {
    transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
    transition: position.x === 0 ? 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 0.1s ease-out',
  };

  if (href) {
    return (
      <a
        ref={buttonRef as unknown as React.RefObject<HTMLAnchorElement>}
        href={href}
        style={inlineStyle}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={baseClasses}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef as unknown as React.RefObject<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      style={inlineStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={baseClasses}
    >
      {children}
    </button>
  );
};

