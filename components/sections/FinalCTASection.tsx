'use client';

import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { InquiryForm } from '../ui/InquiryForm';
import { AdventurePackage, IndonesianDestination, SessionUser } from '@/types';
import { MessageSquare, ShieldCheck, Clock, CheckCircle } from 'lucide-react';

interface FinalCTASectionProps {
  packages: AdventurePackage[];
  destinations: IndonesianDestination[];
  onShowNoticeModal: (message: string, context: string) => void;
  user: SessionUser | null;
  preselectedPackage?: string;
  preselectedDestination?: string;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({
  packages,
  destinations,
  onShowNoticeModal,
  user,
  preselectedPackage,
  preselectedDestination,
}) => {
  return (
    <section id="kontak" className="py-20 lg:py-28 bg-[#101114] border-b border-[#2D323B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: CTA Pitch & Reassurance */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              badge="KONSULTASI PERJALANAN"
              title="MULAI UJI NYALIMU HARI INI."
              subtitle="Punya rencana menaklukkan puncak gunung, jeram sungai, atau terbang di atas lembah Indonesia? Diskusikan ide perjalananmu langsung dengan kami."
            />

            <div className="p-5 rounded-sm bg-[#17191E] border border-[#2D323B] space-y-4">
              <h4 className="text-xs font-heading font-bold uppercase tracking-wider text-[#D7FF3F] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D7FF3F]" />
                Keuntungan Konsultasi WhatsApp NEKAT:
              </h4>

              <ul className="space-y-3 text-xs sm:text-sm text-neutral-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#F02B35] shrink-0 mt-0.5" />
                  <span>
                    <strong>Verifikasi Kuota Lapangan:</strong> Kami mengecek langsung ketersediaan izin simaksi dan slot pemandu lokal sebelum kamu membuat komitmen finansial.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#F02B35] shrink-0 mt-0.5" />
                  <span>
                    <strong>Asesmen Kebugaran Terarah:</strong> Rekomendasi jalur yang realistis sesuai kapasitas fisik dan pengalaman anggota kelompokmu.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#F02B35] shrink-0 mt-0.5" />
                  <span>
                    <strong>Transparansi Rincian Biaya:</strong> Tidak ada biaya tersembunyi; perincian fasilitas operator disampaikan jelas sebelum pemesanan disetujui.
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-4 rounded-xs bg-[#17191E]/50 border border-white/5 flex items-center gap-3 text-xs text-neutral-400">
              <Clock className="w-4 h-4 text-[#FF6A24] shrink-0" />
              <span>
                Respon Cepat Tim: Jam operasional 08.00 - 20.00 WIB setiap hari.
              </span>
            </div>
          </div>

          {/* Right Column: Inquiry Form Component */}
          <div className="lg:col-span-7">
            <InquiryForm
              packages={packages}
              destinations={destinations}
              onShowNoticeModal={onShowNoticeModal}
              user={user}
              initialPackage={preselectedPackage}
              initialDestination={preselectedDestination}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
