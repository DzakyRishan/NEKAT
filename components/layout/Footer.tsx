'use client';

import React from 'react';
import { BRAND_CONFIG } from '@/config/brand';
import { PHOTO_CREDITS } from '@/config/photo-credits';
import { Button } from '../ui/Button';
import {
  Compass,
  ArrowUp,
  MessageSquare,
  Instagram,
  Youtube,
  ShieldCheck,
  MapPin,
  Mail,
} from 'lucide-react';

interface FooterProps {
  onDirectConsult: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onDirectConsult }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0C0E] border-t border-[#2D323B] text-[#F5F3EE] pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#2D323B]/60">
          {/* Col 1 & 2: Brand Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xs bg-[#F02B35] flex items-center justify-center font-heading font-black text-white text-lg">
                N
              </div>
              <span className="font-heading font-black tracking-tight text-3xl text-white">
                NEKAT<span className="text-[#F02B35]">.</span>
              </span>
            </div>

            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              {BRAND_CONFIG.promise}
            </p>

            <div className="p-3.5 bg-[#17191E] border border-[#2D323B] rounded-xs space-y-2 max-w-md">
              <div className="flex items-center gap-2 text-xs font-heading uppercase tracking-wider text-[#D7FF3F]">
                <ShieldCheck className="w-4 h-4 text-[#D7FF3F]" />
                Komitmen Keselamatan Lapangan
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                NEKAT memprioritaskan mitigasi risiko, pemandu lokal terverifikasi, dan transparansi kesiapan fisik untuk setiap penjelajahan alam liar Indonesia.
              </p>
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                size="sm"
                onClick={onDirectConsult}
                icon={<MessageSquare className="w-4 h-4" />}
                className="text-xs"
              >
                KONSULTASI PETUALANGAN SEKARANG
              </Button>
            </div>
          </div>

          {/* Col 3: Navigasi Anchor */}
          <div className="space-y-3">
            <h4 className="text-xs font-heading font-bold uppercase tracking-widest text-[#FF6A24]">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2 text-xs font-heading uppercase tracking-wider text-neutral-300">
              <li>
                <a href="#beranda" className="hover:text-[#F02B35] transition-colors block py-0.5">
                  Beranda Utama
                </a>
              </li>
              <li>
                <a href="#petualangan" className="hover:text-[#F02B35] transition-colors block py-0.5">
                  Kategori Petualangan
                </a>
              </li>
              <li>
                <a href="#paket" className="hover:text-[#F02B35] transition-colors block py-0.5">
                  Koleksi Paket Pilihan
                </a>
              </li>
              <li>
                <a href="#destinasi" className="hover:text-[#F02B35] transition-colors block py-0.5">
                  Eksplorasi Destinasi
                </a>
              </li>
              <li>
                <a href="#keunggulan" className="hover:text-[#F02B35] transition-colors block py-0.5">
                  Filosofi & Keunggulan
                </a>
              </li>
              <li>
                <a href="#keselamatan" className="hover:text-[#F02B35] transition-colors block py-0.5">
                  Standar Keselamatan
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#F02B35] transition-colors block py-0.5">
                  Pertanyaan Umum (FAQ)
                </a>
              </li>
              <li>
                <a href="#kontak" className="hover:text-[#F02B35] transition-colors block py-0.5">
                  Formulir Konsultasi
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Kategori Utama */}
          <div className="space-y-3">
            <h4 className="text-xs font-heading font-bold uppercase tracking-widest text-[#D7FF3F]">
              Kategori Wisata
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>Mountain & Volcano Trekking</li>
              <li>Whitewater Rafting & Canyoning</li>
              <li>Tandem Paragliding</li>
              <li>Sport & Traditional Rock Climbing</li>
              <li>4x4 Off-Road Caldera Expedition</li>
              <li>Ocean Wave Surfing</li>
            </ul>
          </div>

          {/* Col 5: Kontak & Kanal Resmi */}
          <div className="space-y-3">
            <h4 className="text-xs font-heading font-bold uppercase tracking-widest text-neutral-300">
              Kanal & Informasi Resmi
            </h4>

            <div className="space-y-2 text-xs text-neutral-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#FF6A24] shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.officialContact.locationDisplay}</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#FF6A24] shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.officialContact.email}</span>
              </div>
              <div className="flex items-start gap-2">
                <Compass className="w-4 h-4 text-[#FF6A24] shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.officialContact.operationalHours}</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="block text-[11px] font-heading uppercase tracking-wider text-neutral-500 mb-2">
                Ikuti Kami
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={BRAND_CONFIG.socialMedia.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram NEKAT"
                  className="inline-flex items-center gap-2 px-2.5 py-2 rounded-xs bg-[#17191E] hover:bg-[#F02B35] text-neutral-300 hover:text-white transition-colors border border-[#2D323B] text-xs"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{BRAND_CONFIG.socialMedia.instagram.handle}</span>
                </a>
                <a
                  href={BRAND_CONFIG.socialMedia.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube NEKAT"
                  className="p-2 rounded-xs bg-[#17191E] hover:bg-[#F02B35] text-neutral-300 hover:text-white transition-colors border border-[#2D323B]"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Kredit foto (wajib untuk lisensi Creative Commons) */}
        <details className="pt-6 text-[11px] text-neutral-500">
          <summary className="cursor-pointer select-none hover:text-neutral-300 transition-colors">
            Kredit foto
          </summary>
          <ul className="mt-2 space-y-1">
            {PHOTO_CREDITS.map((c) => (
              <li key={c.sourceUrl}>
                {c.subject}: foto oleh{' '}
                <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                  {c.author}
                </a>{' '}
                via Wikimedia Commons, lisensi{' '}
                <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                  {c.license}
                </a>
                .
              </li>
            ))}
          </ul>
        </details>

        {/* Bottom Bar: Copyright & Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            © {currentYear} {BRAND_CONFIG.name}. Seluruh Hak Cipta Dilindungi Undang-Undang.
            <span className="block sm:inline sm:ml-2 text-neutral-600">
              Aktivitas luar ruangan ekstrem memiliki risiko inheren; pastikan kondisi fisik dan patuhi instruksi pemandu lapangan.
            </span>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Kembali ke atas halaman"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-[#17191E] border border-[#2D323B] text-neutral-300 hover:text-white hover:border-[#F02B35] transition-colors text-xs font-heading uppercase tracking-wider shrink-0"
          >
            <span>KEMBALI KE ATAS</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#F02B35]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
