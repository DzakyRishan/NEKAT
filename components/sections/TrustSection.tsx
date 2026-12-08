'use client';

import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { ShieldCheck, Compass, FileText, CheckCircle2, MessageCircle } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const trustPoints = [
    {
      title: 'Transparansi Tanpa Klaim Kosong',
      icon: <ShieldCheck className="w-5 h-5 text-[#D7FF3F]" />,
      desc: 'Kami tidak memajang rating bintang palsu, testimoni karangan, atau sertifikasi yang belum diverifikasi. Semua informasi disajikan jujur sesuai kondisi lapangan terkini.',
    },
    {
      title: 'Verifikasi Izin & Simaksi Resmi',
      icon: <FileText className="w-5 h-5 text-[#FF6A24]" />,
      desc: 'Setiap kegiatan di kawasan konservasi nasional (seperti Gunung Rinjani atau Bromo Tengger) mengikuti kuota dan perizinan resmi pihak berwenang.',
    },
    {
      title: 'Evaluasi Kebugaran Peserta',
      icon: <Compass className="w-5 h-5 text-[#F02B35]" />,
      desc: 'Kami tidak akan memaksakan kamu mengambil rute di luar batas kemampuan fisikmu. Kesesuaian fisik dan mitigasi adalah prioritas nomor satu kami.',
    },
    {
      title: 'Komunikasi Langsung dengan Tim Operasional',
      icon: <MessageCircle className="w-5 h-5 text-blue-400" />,
      desc: 'Pertanyaan teknis seputar kondisi rute, suhu, arus sungai, dan peralatan dijawab langsung oleh tim yang memahami medan petualangan.',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#101114] border-b border-[#2D323B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            badge="KOMITMEN TRANSPARANSI"
            title="APA YANG PERLU KAMU TAHU SEBELUM BERANGKAT"
            subtitle="Kami membangun reputasi di atas integritas dan keselamatan nyata. Inilah dasar kepercayaan yang kami pegang untuk setiap petualang NEKAT."
          />
        </div>

        {/* Trust Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustPoints.map((point, index) => (
            <div
              key={index}
              className="p-6 rounded-sm bg-[#17191E] border border-[#2D323B] flex flex-col justify-between space-y-4 hover:border-neutral-500 transition-colors shadow-md"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xs bg-[#101114] border border-white/5 flex items-center justify-center">
                  {point.icon}
                </div>
                <h3 className="text-base font-heading font-bold uppercase tracking-tight text-white">
                  {point.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {point.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#2D323B] text-[11px] font-mono text-[#D7FF3F] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Prinsip NEKAT</span>
              </div>
            </div>
          ))}
        </div>

        {/* Note on Real Reviews */}
        <div className="mt-8 p-4 rounded-xs bg-[#17191E] border border-[#2D323B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-neutral-400">
          <div>
            <span className="font-semibold text-neutral-200 uppercase font-heading tracking-wider block sm:inline mr-2">
              Status Ulasan Pelanggan:
            </span>
            Kompilasi ulasan dan testimoni peserta asli akan dipublikasikan secara transparan setelah penutupan musim ekspedisi pertama.
          </div>
          <span className="text-[11px] text-[#FF6A24] font-mono uppercase shrink-0">
            Audit Integritas Brand
          </span>
        </div>
      </div>
    </section>
  );
};
