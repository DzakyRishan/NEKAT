'use client';

import React from 'react';
import Image from 'next/image';
import { Mountain, Waves, Wind, Compass, Zap } from 'lucide-react';

export const IntroSection: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-28 bg-[#101114] border-b border-[#2D323B] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Big Editorial Statement */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xs bg-[#F02B35]/15 border border-[#F02B35]/40 text-[#F02B35] text-xs font-heading font-semibold uppercase tracking-widest">
              <Zap className="w-3.5 h-3.5" />
              <span>BRAND POSITIONING</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black uppercase tracking-tight text-white leading-[1.05] text-balance">
              INDONESIA BUKAN CUMA UNTUK DILIHAT.<br />
              <span className="text-[#F02B35]">INDONESIA UNTUK DIJELAJAHI.</span>
            </h2>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
              NEKAT mempertemukan wisatawan pencari adrenalin dengan pengalaman menantang di alam liar nusantara melalui perjalanan yang dirancang matang, terukur, dan dipandu sesuai karakter autentik setiap aktivitas.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#2D323B]">
              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-[#FF6A24]">
                  <Mountain className="w-4 h-4" />
                  Vulkanik
                </span>
                <p className="text-xs text-neutral-400">Pegunungan cincin api & kawah asam belerang</p>
              </div>

              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-[#D7FF3F]">
                  <Waves className="w-4 h-4" />
                  Arus Liar
                </span>
                <p className="text-xs text-neutral-400">Jeram sungai ngarai purba & gelombang samudra</p>
              </div>

              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-white">
                  <Compass className="w-4 h-4" />
                  Karst & Dinding
                </span>
                <p className="text-xs text-neutral-400">Tebing batu kapur vertikal & jalur multipitch</p>
              </div>

              <div className="space-y-1">
                <span className="flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-[#F02B35]">
                  <Wind className="w-4 h-4" />
                  Termal Udara
                </span>
                <p className="text-xs text-neutral-400">Penerbangan bebas di atas lembah perbukitan</p>
              </div>
            </div>
          </div>

          {/* Right Column: High-Impact Editorial Image Layout */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] w-full rounded-sm overflow-hidden border border-[#2D323B] bg-[#17191E] shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1530866495561-507c9faab2ed?q=80&w=1000&auto=format&fit=crop"
                alt="Aksi arung jeram di sungai berarus deras menantang"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-5 left-5 right-5 p-4 bg-[#101114]/90 border border-white/10 rounded-xs backdrop-blur-xs">
                <span className="text-[10px] font-mono text-[#D7FF3F] uppercase tracking-wider block">
                  FILOSOFI NEKAT
                </span>
                <p className="text-xs sm:text-sm font-heading font-semibold uppercase text-white mt-0.5">
                  &ldquo;Batas bukan untuk ditakuti, tapi untuk dipahami lewat persiapan matang.&rdquo;
                </p>
              </div>
            </div>

            {/* Decorative accent corner */}
            <div className="absolute -top-3 -right-3 w-16 h-16 border-t-2 border-r-2 border-[#F02B35] pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};
