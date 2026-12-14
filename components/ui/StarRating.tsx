'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  /** Nilai bintang 0-5. Boleh pecahan untuk tampilan rata-rata (mis. 4.3). */
  value: number;
  /** Kalau diisi, bintang bisa diklik untuk memilih nilai (mode input). */
  onChange?: (value: number) => void;
  size?: number;
  className?: string;
}

/** Deretan bintang. Read-only kalau onChange tidak diberikan. */
export const StarRating: React.FC<StarRatingProps> = ({ value, onChange, size = 20, className }) => {
  const [hover, setHover] = useState(0);
  const interactive = typeof onChange === 'function';
  const shown = interactive && hover > 0 ? hover : value;

  return (
    <div className={`inline-flex items-center gap-0.5 ${className ?? ''}`} role={interactive ? 'radiogroup' : undefined}>
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = shown >= i;
        const half = !filled && shown >= i - 0.5;
        const star = (
          <span className="relative inline-block" style={{ width: size, height: size }}>
            <Star className="absolute inset-0 text-[#2D323B]" style={{ width: size, height: size }} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: half ? size / 2 : filled ? size : 0 }}>
              <Star
                className="text-[#D7FF3F]"
                style={{ width: size, height: size }}
                fill="currentColor"
              />
            </span>
          </span>
        );

        if (!interactive) return <span key={i}>{star}</span>;

        return (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={value === i}
            aria-label={`${i} bintang`}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(0)}
            onClick={() => onChange?.(i)}
            className="cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F02B35] rounded-xs"
          >
            {star}
          </button>
        );
      })}
    </div>
  );
};
