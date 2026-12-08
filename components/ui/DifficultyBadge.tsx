import React from 'react';
import { DifficultyLevel } from '@/types';
import { cn } from '@/lib/utils';
import { Flame, ShieldAlert, Mountain } from 'lucide-react';

interface DifficultyBadgeProps {
  difficulty: DifficultyLevel;
  showIcon?: boolean;
  className?: string;
}

export const DifficultyBadge: React.FC<DifficultyBadgeProps> = ({
  difficulty,
  showIcon = true,
  className,
}) => {
  const getBadgeConfig = (level: DifficultyLevel) => {
    switch (level) {
      case 'MENENGAH':
        return {
          bg: 'bg-[#FF6A24]/15 border-[#FF6A24]/40 text-[#FF8547]',
          dot: 'bg-[#FF6A24]',
          icon: <Mountain className="w-3 h-3" />,
          label: 'MENENGAH',
        };
      case 'MENANTANG':
        return {
          bg: 'bg-[#FF4A1C]/20 border-[#FF4A1C]/50 text-[#FFA07A]',
          dot: 'bg-[#FF4A1C]',
          icon: <Flame className="w-3 h-3" />,
          label: 'MENANTANG',
        };
      case 'EKSTREM':
        return {
          bg: 'bg-[#F02B35]/25 border-[#F02B35] text-[#FF636B]',
          dot: 'bg-[#F02B35] animate-pulse',
          icon: <ShieldAlert className="w-3 h-3 text-[#F02B35]" />,
          label: 'EKSTREM',
        };
      default:
        return {
          bg: 'bg-white/10 border-white/20 text-white',
          dot: 'bg-white',
          icon: null,
          label: level,
        };
    }
  };

  const config = getBadgeConfig(difficulty);

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-heading font-semibold uppercase tracking-wider border rounded-xs backdrop-blur-xs',
        config.bg,
        className
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', config.dot)} />
      {showIcon && config.icon}
      <span>{config.label}</span>
    </span>
  );
};
