'use client';

import React, { useState } from 'react';
import { BRAND_CONFIG } from '@/config/brand';
import { ArrowRight, X } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  const [visible, setVisible] = useState(true);

  if (!visible || !BRAND_CONFIG.announcement.enabled) return null;

  return (
    <div className="relative bg-[#F02B35] text-white text-xs font-semibold py-2 px-4 z-40 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex-1 flex items-center justify-center flex-wrap gap-2 text-center">
          <span className="bg-black/25 px-2 py-0.5 rounded-xs font-heading uppercase text-[10px] tracking-wider text-neutral-100">
            {BRAND_CONFIG.announcement.badge}
          </span>
          <span className="font-normal">{BRAND_CONFIG.announcement.text}</span>
          <a
            href={BRAND_CONFIG.announcement.ctaTarget}
            onClick={(e) => {
              if (BRAND_CONFIG.announcement.ctaTarget.startsWith('#')) {
                const el = document.querySelector(BRAND_CONFIG.announcement.ctaTarget);
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: 'smooth' });
                }
              }
            }}
            className="inline-flex items-center gap-1 font-heading uppercase tracking-wider underline hover:text-[#D7FF3F] ml-1 shrink-0"
          >
            <span>{BRAND_CONFIG.announcement.ctaText}</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>

        <button
          onClick={() => setVisible(false)}
          aria-label="Tutup pengumuman"
          className="p-1 hover:bg-black/20 rounded-xs transition-colors shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
