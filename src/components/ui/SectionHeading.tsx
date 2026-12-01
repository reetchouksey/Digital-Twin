import React from 'react';
import { Badge } from './Badge';

interface SectionHeadingProps {
  badge?: string;
  badgeVariant?: 'cyan' | 'green' | 'amber' | 'danger' | 'neutral';
  title: string;
  gradientWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  badgeVariant = 'cyan',
  title,
  gradientWord,
  subtitle,
  align = 'center',
  className = '',
}) => {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  let titleContent: React.ReactNode = title;
  if (gradientWord && title.includes(gradientWord)) {
    const parts = title.split(gradientWord);
    titleContent = (
      <>
        {parts[0]}
        <span className="text-gradient-cyan-green">{gradientWord}</span>
        {parts[1]}
      </>
    );
  }

  return (
    <div className={`max-w-3xl mb-12 sm:mb-16 ${alignClass} ${className}`}>
      {badge && (
        <div className="mb-4">
          <Badge variant={badgeVariant} pulse>{badge}</Badge>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold tracking-tight text-slate-900 dark:text-twin-white leading-tight mb-4">
        {titleContent}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-slate-600 dark:text-twin-muted font-body leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};
