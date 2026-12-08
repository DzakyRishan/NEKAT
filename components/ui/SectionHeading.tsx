import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  align = 'left',
  light = false,
  className,
}) => {
  return (
    <div
      className={cn(
        'space-y-3 max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {badge && (
        <div
          className={cn(
            'inline-flex items-center gap-2 px-3 py-1 text-xs font-heading font-semibold uppercase tracking-widest rounded-xs border',
            align === 'center' ? 'mx-auto' : '',
            light
              ? 'bg-black/10 border-black/20 text-neutral-800'
              : 'bg-[#F02B35]/15 border-[#F02B35]/40 text-[#F02B35]'
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F02B35]" />
          <span>{badge}</span>
        </div>
      )}

      <h2
        className={cn(
          'text-3xl sm:text-4xl lg:text-5xl font-heading font-bold uppercase tracking-tight text-balance leading-[1.08]',
          light ? 'text-[#101114]' : 'text-[#F5F3EE]'
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            'text-base sm:text-lg leading-relaxed text-balance',
            light ? 'text-neutral-700' : 'text-[#F5F3EE]/75'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
