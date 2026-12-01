import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  external?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  icon,
  iconRight,
  children,
  className = '',
  ...rest
}) => {
  const baseClasses = "inline-flex items-center justify-center font-medium font-heading tracking-wide transition-all duration-200 rounded-xl select-none focus:outline-none focus:ring-2 focus:ring-cyan-500/50 active:scale-[0.98]";

  const sizeClasses = {
    sm: "text-xs px-3.5 py-1.5 gap-1.5",
    md: "text-sm px-5 py-2.5 gap-2",
    lg: "text-base px-6 py-3.5 gap-2.5",
  }[size];

  const variantClasses = {
    primary: "btn-gradient shadow-glow-sm hover:shadow-glow-cyan font-semibold",
    secondary: "bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300/80 dark:bg-twin-graphite/80 dark:text-twin-white dark:border-white/10 dark:hover:border-twin-cyan/40 dark:hover:bg-twin-graphite dark:hover:shadow-glow-sm shadow-sm",
    ghost: "bg-transparent text-slate-700 hover:bg-slate-100 hover:text-cyan-600 dark:text-twin-white dark:hover:bg-white/5 dark:hover:text-twin-cyan",
    outline: "bg-transparent text-cyan-600 dark:text-twin-cyan border border-cyan-500/40 hover:bg-cyan-500/10 hover:border-cyan-500",
  }[variant];

  const fullClasses = `${baseClasses} ${sizeClasses} ${variantClasses} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={fullClasses}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {icon && <span className="flex-shrink-0">{icon}</span>}
        <span>{children}</span>
        {iconRight && <span className="flex-shrink-0">{iconRight}</span>}
      </a>
    );
  }

  return (
    <button className={fullClasses} {...rest}>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
      {iconRight && <span className="flex-shrink-0">{iconRight}</span>}
    </button>
  );
};
