import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      children,
      icon,
      iconPosition = 'right',
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-heading font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F02B35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101114] select-none';

    const variants = {
      primary:
        'bg-[#F02B35] text-white hover:bg-[#d6212a] active:scale-[0.98] shadow-lg shadow-[#F02B35]/20',
      secondary:
        'bg-[#20232A] text-[#F5F3EE] hover:bg-[#2C3038] hover:text-white border border-[#2D323B] active:scale-[0.98]',
      outline:
        'bg-transparent text-[#F5F3EE] hover:text-white hover:bg-white/5 border-2 border-[#2D323B] hover:border-[#F02B35] active:scale-[0.98]',
      accent:
        'bg-[#D7FF3F] text-[#101114] hover:bg-[#c6f030] active:scale-[0.98] font-bold shadow-lg shadow-[#D7FF3F]/20',
      ghost:
        'bg-transparent text-[#F5F3EE] hover:text-[#F02B35] hover:bg-white/5',
    };

    const sizes = {
      sm: 'text-xs px-3.5 py-2 gap-1.5 rounded-sm',
      md: 'text-sm px-5 py-3 gap-2 rounded-sm',
      lg: 'text-base px-7 py-4 gap-2.5 rounded-sm',
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
