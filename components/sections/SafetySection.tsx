'use client';

import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import {
  ShieldAlert,
  AlertTriangle,
  HeartPulse,
  CloudSun,
  ShieldCheck,
  CheckSquare,
  LifeBuoy,
} from 'lucide-react';

export const SafetySection: React.FC = () => {
  const safetyChecklist = [
    {
      title: 'Persyaratan Usia & Kondisi Fisik',
      icon: <HeartPulse className="w-5 h-5 text-[#F02B35]" />,
      desc: 'Setiap calon peserta wajib mengisi asesmen kebugaran dan bebas dari kontraindikasi medis akut (gangguan jantung, epilepsi, dsb).',
      status: 'Wajib Verifikasi Mandiri',
    },
    {
      title: 'Tingkat Pengalaman yang Sesuai',
      icon: <ShieldAlert className="w-5 h-5 text-[#FF6A24]" />,
      desc: 'Tidak semua jalur cocok untuk pemula. Penyelenggara merekomendasikan opsi jalur sesuai rekam jejak aktivitas fisik peserta.',
      status: 'Konsultasi Pra-Rute',
    },
    {
      title: 'Peralatan Pribadi vs Disediakan',
      icon: <CheckSquare className="w-5 h-5 text-[#D7FF3F]" />,
      desc: 'Perlengkapan teknis utama (helm standar CE, harness, pelampung) dipastikan operator. Peserta menyiapkan pakaian dan sepatu outdoor tepat.',
      status: 'Checklist Terperinci',
    },
    {
      title: 'Prakiraan Cuaca & Protokol Pembatalan',
      icon: <CloudSun className="w-5 h-5 text-blue-400" />,
      desc: 'Pemantauan harian BMKG dan badan vulkanologi (PVMBG). Kegiatan dialihkan atau dijadwalkan ulang jika cuaca melampaui batas aman.',
      status: 'Hak Veto Keselamatan',
    },
    {
      title: 'Peran Pemandu & SOP Evakuasi Darurat',
      icon: <LifeBuoy className="w-5 h-5 text-emerald-400" />,
      desc: 'Prioritas instruktur dan river/mountain guide berlisensi dengan pengetahuan titik evakuasi dan jalur pertolongan pertama terdekat.',
      status: 'Mitra Lokal Terlatih',
    },
    {
      title: 'Perlindungan & Asuransi Perjalanan',
      icon: <ShieldCheck className="w-5 h-5 text-purple-400" />,
      desc: 'Status polis perlindungan khusus olahraga ekstrem wajib dikonfirmasi bersama tim NEKAT sebelum keberangkatan disetujui.',
      status: 'Konfirmasi Pra-Pemesanan',
    },
  ];

  return (
    <section id="keselamatan" className="py-20 lg:py-28 bg-[#17191E] border-b border-[#2D323B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            badge="SAFETY-FIRST COMMITMENT"
            title="ADRENALIN BOLEH TINGGI. KESIAPAN HARUS LEBIH TINGGI."
            subtitle="Petualangan alam bebas membawa risiko inheren yang tidak bisa dihilangkan secara mutlak. Kami tidak pernah mengklaim 'aman 100%', melainkan menerapkan manajemen risiko dan disiplin teknis tinggi."
          />
        </div>

        {/* Safety Disclaimer Banner */}
        <div className="p-4 sm:p-5 rounded-sm bg-[#101114] border-l-4 border-l-[#F02B35] border border-[#2D323B] mb-10 flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-[#F02B35] shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm">
            <span className="font-heading font-bold uppercase text-white block">
              Pernyataan Tanggung Jawab & Risiko Terbuka:
            </span>
            <p className="text-neutral-300 leading-relaxed">
              Seluruh peserta wajib memahami bahwa kegiatan mendaki gunung vulkanik, arung jeram, paralayang, surfing ombak karang, dan panjat tebing memiliki bahaya objektif alam (kondisi cuaca, gempa, debit air sungai liar). Kepatuhan mutlak terhadap instruksi pemandu lapangan adalah syarat mutlak keselamatan.
            </p>
          </div>
        </div>

        {/* 6-Point Safety Verification Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {safetyChecklist.map((item, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-sm bg-[#101114] border border-[#2D323B] flex flex-col justify-between space-y-4 shadow-md hover:border-neutral-500 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xs bg-[#17191E] border border-white/5">
                    {item.icon}
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-white/5 border border-white/10 text-neutral-300 rounded-xs">
                    {item.status}
                  </span>
                </div>

                <h3 className="text-base font-heading font-bold uppercase tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-[#2D323B]/60 text-[11px] text-neutral-500 flex items-center justify-between">
                <span>Checklist #{idx + 1}</span>
                <span className="text-[#D7FF3F] font-semibold">Standar NEKAT</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
