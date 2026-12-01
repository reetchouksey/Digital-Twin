import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'green' | 'amber' | 'danger' | 'neutral';
  pulse?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'cyan',
  pulse = false,
  className = '',
  icon,
}) => {
  const variantStyles = {
    cyan: "bg-twin-cyan/10 border-twin-cyan/30 text-twin-cyan",
    green: "bg-twin-green/10 border-twin-green/30 text-twin-green",
    amber: "bg-twin-amber/10 border-twin-amber/30 text-twin-amber",
    danger: "bg-twin-danger/10 border-twin-danger/30 text-twin-danger",
    neutral: "bg-white/5 border-white/10 text-twin-white/80",
  }[variant];

  const dotColors = {
    cyan: "bg-twin-cyan",
    green: "bg-twin-green",
    amber: "bg-twin-amber",
    danger: "bg-twin-danger",
    neutral: "bg-twin-white",
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono tracking-wider uppercase rounded-full border backdrop-blur-sm ${variantStyles} ${className}`}
    >
      {pulse ? (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColors}`} />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColors}`} />
        </span>
      ) : icon ? (
        <span className="flex-shrink-0">{icon}</span>
      ) : (
        <span className={`inline-block w-1.5 h-1.5 rounded-full ${dotColors}`} />
      )}
      <span>{children}</span>
    </span>
  );
};

