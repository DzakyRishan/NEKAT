import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  /** Tidak ditampilkan lagi (revisi: label merah di atas judul dihapus). Dibiarkan agar pemanggil lama tetap valid. */
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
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
