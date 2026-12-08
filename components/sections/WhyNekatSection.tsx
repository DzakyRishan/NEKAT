'use client';

import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { Target, Users, FileCheck, SlidersHorizontal } from 'lucide-react';

export const WhyNekatSection: React.FC = () => {
  const pillars = [
    {
      number: '01',
      icon: <Target className="w-6 h-6 text-[#F02B35]" />,
      title: 'EXPERIENCES THAT MATTER',
      tagline: 'Fokus pada Otentisitas Alam',
      description:
        'Kami tidak menawarkan wisata massal berpiknik santai. Setiap kurasi berfokus langsung pada intensitas aktivitas, keaslian bentang alam, dan esensi tantangan yang sesungguhnya.',
      color: 'border-[#F02B35]/40 hover:border-[#F02B35]',
    },
    {
      number: '02',
      icon: <Users className="w-6 h-6 text-[#FF6A24]" />,
      title: 'LOCAL KNOWLEDGE',
      tagline: 'Pemandu & Komunitas Lokal',
      description:
        'Keselamatan dan kedalaman pengalaman berakar pada kearifan lokal. Kami memprioritaskan kolaborasi erat dengan porter, river guide, dan pemanjat lokal yang memahami seluk-beluk medan.',
      color: 'border-[#FF6A24]/40 hover:border-[#FF6A24]',
    },
    {
      number: '03',
      icon: <FileCheck className="w-6 h-6 text-[#D7FF3F]" />,
      title: 'PREPARED ADVENTURES',
      tagline: 'Briefing & Mitigasi Risiko',
      description:
        'Tidak ada keberangkatan tanpa persiapan matang. Mulai dari checklist fisik, packing list teknis, hingga koordinasi prosedur darurat disiapkan secara terstruktur bersama operator.',
      color: 'border-[#D7FF3F]/40 hover:border-[#D7FF3F]',
    },
    {
      number: '04',
      icon: <SlidersHorizontal className="w-6 h-6 text-white" />,
      title: 'ADVENTURE FOR YOUR LEVEL',
      tagline: 'Kesesuaian Kapasitas & Nyali',
      description:
        'Nyali harus berpadu dengan kemampuan nyata. Kami membantu calon peserta menakar tingkat pengalaman dan kondisi fisik agar petualangan terasa menantang tanpa melampaui batas bahaya.',
      color: 'border-white/20 hover:border-white',
    },
  ];

  return (
    <section id="keunggulan" className="py-20 lg:py-28 bg-[#101114] border-b border-[#2D323B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeading
            badge="DIFERENSIASI BRAND"
            title="NEKAT BUKAN BERARTI TANPA PERHITUNGAN."
            subtitle="Keberanian sejati lahir dari kesiapan matang. Kami memperlakukan alam bebas Indonesia dengan rasa hormat tinggi dan kalkulasi keselamatan yang serius."
          />
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className={`p-6 sm:p-7 rounded-sm bg-[#17191E] border ${pillar.color} transition-all duration-300 flex flex-col justify-between space-y-6 shadow-lg`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-black text-2xl text-neutral-600">
                    {pillar.number}
                  </span>
                  <div className="p-2.5 bg-[#101114] rounded-xs border border-white/5">
                    {pillar.icon}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-heading uppercase tracking-widest text-neutral-400 block mb-1">
                    {pillar.tagline}
                  </span>
                  <h3 className="text-lg font-heading font-bold uppercase tracking-tight text-white">
                    {pillar.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#2D323B] text-[11px] font-mono text-neutral-500">
                Pilar Operasional NEKAT
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
