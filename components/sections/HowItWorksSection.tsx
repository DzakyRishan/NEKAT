'use client';

import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { Search, MessageSquare, ClipboardCheck, Backpack } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'PILIH PETUALANGAN',
      tagline: 'Eksplorasi Medan',
      desc: 'Jelajahi pilihan aktivitas ekstrem dan destinasi yang sesuai dengan hasrat petualangan dan batas nyalimu.',
      icon: <Search className="w-5 h-5 text-[#F02B35]" />,
    },
    {
      step: '02',
      title: 'KONSULTASIKAN KEBUTUHAN',
      tagline: 'Kirim Draf via WhatsApp',
      desc: 'Sampaikan perkiraan tanggal, jumlah anggota tim, riwayat fisik, serta pertanyaan teknis kepada tim NEKAT.',
      icon: <MessageSquare className="w-5 h-5 text-[#FF6A24]" />,
    },
    {
      step: '03',
      title: 'KONFIRMASI DETAIL',
      tagline: 'Verifikasi Operasional',
      desc: 'Tim kami memverifikasi kuota simaksi, kesiapan operator lokal berlisensi, rincian biaya resmi, dan jadwal cuaca.',
      icon: <ClipboardCheck className="w-5 h-5 text-[#D7FF3F]" />,
    },
    {
      step: '04',
      title: 'SIAP BERANGKAT',
      tagline: 'Briefing & Ekspedisi',
      desc: 'Setelah konfirmasi resmi disepakati, kamu menerima panduan perlengkapan, briefing SOP, dan bersiap uji nyali di lapangan.',
      icon: <Backpack className="w-5 h-5 text-white" />,
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#101114] border-b border-[#2D323B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeading
            badge="ALUR KONSULTASI & PERJALANAN"
            title="BAGAIMANA EKSPEDISIMU DIMULAI?"
            subtitle="Kami memastikan alur pemesanan jelas, transparan, dan terverifikasi secara operasional sebelum kamu menginjakkan kaki di medan ekstrem."
          />
        </div>

        {/* 4 Steps Grid with connecting elements */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((s, idx) => (
            <div
              key={s.step}
              className="relative p-6 sm:p-7 rounded-sm bg-[#17191E] border border-[#2D323B] flex flex-col justify-between space-y-6 shadow-lg group hover:border-[#F02B35] transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-black text-3xl sm:text-4xl text-[#F02B35]/70 group-hover:text-[#F02B35] transition-colors">
                    {s.step}
                  </span>
                  <div className="p-2.5 rounded-xs bg-[#101114] border border-white/5">
                    {s.icon}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-heading font-semibold uppercase tracking-widest text-[#FF6A24] block mb-1">
                    {s.tagline}
                  </span>
                  <h3 className="text-lg font-heading font-bold uppercase tracking-tight text-white">
                    {s.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {s.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#2D323B] flex items-center justify-between text-[11px] font-mono text-neutral-500">
                <span>Tahap {idx + 1} dari 4</span>
                <span className="text-neutral-400 group-hover:text-white transition-colors">Verifikasi Nyata</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
