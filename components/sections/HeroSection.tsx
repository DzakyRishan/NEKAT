'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '../ui/Button';
import { ArrowDown, MessageSquare, Compass, ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
  onConsultClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onConsultClick,
}) => {
  return (
    <section
      id="beranda"
      className="relative min-h-[85svh] lg:min-h-[92svh] flex items-center justify-center overflow-hidden bg-[#101114]"
    >
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2000&auto=format&fit=crop"
          alt="Lanskap puncak gunung dan kaldera vulkanik Indonesia di bawah awan tebal"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105 transform motion-safe:transition-transform motion-safe:duration-10000 motion-safe:hover:scale-100"
          referrerPolicy="no-referrer"
        />
        {/* Controlled gradient overlay for optimal readability without losing dramatic photo backdrop */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-[#101114]/75 to-black/60" />
        <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-transparent via-[#101114]/40 to-[#101114]/90" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center flex flex-col items-center">
        {/* Visual Pill Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xs bg-black/60 border border-[#F02B35]/40 text-neutral-200 text-xs font-heading font-semibold tracking-widest uppercase mb-6 backdrop-blur-xs shadow-lg shadow-black/50">
          <span className="w-2 h-2 rounded-full bg-[#F02B35] animate-pulse" />
          <span>INDONESIA • OUTDOOR • ADVENTURE</span>
        </div>

        {/* Brand Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-black uppercase tracking-tight text-white leading-[0.98] max-w-5xl text-balance drop-shadow-md">
          UJI NYALI.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5F3EE] to-[#F02B35]">
            JELAJAHI INDONESIA.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-[#F5F3EE]/85 max-w-2xl text-balance leading-relaxed font-normal">
          Dari puncak gunung hingga arus sungai yang liar, temukan petualangan yang membawa kamu lebih dekat dengan sisi paling menantang Indonesia.
        </p>

        {/* Microcopy */}
        <div className="mt-4 flex items-center gap-2 text-[11px] sm:text-xs font-heading font-bold uppercase tracking-widest text-[#D7FF3F]">
          <ShieldCheck className="w-4 h-4 text-[#D7FF3F] shrink-0" />
          <span>PETUALANGAN AUTENTIK. PERSIAPAN MATANG. PENGALAMAN TAK TERLUPAKAN.</span>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
          <Button
            variant="primary"
            size="lg"
            onClick={onExploreClick}
            icon={<Compass className="w-5 h-5" />}
            className="w-full sm:w-auto min-w-[210px]"
          >
            TEMUKAN PETUALANGAN
          </Button>

          <Button
            variant="secondary"
            size="lg"
            onClick={onConsultClick}
            icon={<MessageSquare className="w-5 h-5 text-[#25D366]" />}
            className="w-full sm:w-auto min-w-[210px] bg-black/60 border-white/20 hover:border-[#F02B35]"
          >
            KONSULTASI WHATSAPP
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 lg:mt-20 flex flex-col items-center gap-2 text-neutral-400">
          <span className="text-[10px] font-heading font-semibold uppercase tracking-widest text-neutral-400">
            GULIR UNTUK MENJELAJAH
          </span>
          <button
            onClick={onExploreClick}
            aria-label="Gulir ke pilihan petualangan"
            className="p-2 rounded-full border border-white/10 hover:border-[#F02B35] text-white hover:text-[#F02B35] transition-colors animate-bounce"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
