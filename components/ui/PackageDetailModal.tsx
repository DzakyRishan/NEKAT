'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { AdventurePackage } from '@/types';
import { DifficultyBadge } from './DifficultyBadge';
import { Button } from './Button';
import { ReviewsPanel } from './ReviewsPanel';
import {
  X,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  Activity,
  Luggage,
  MessageSquare,
  AlertTriangle,
  Flame,
} from 'lucide-react';

interface PackageDetailModalProps {
  packageData: AdventurePackage | null;
  isOpen: boolean;
  onClose: () => void;
  onConsult: (pkg: AdventurePackage) => void;
}

export const PackageDetailModal: React.FC<PackageDetailModalProps> = ({
  packageData,
  isOpen,
  onClose,
  onConsult,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !packageData) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-package-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#17191E] border border-[#2D323B] rounded-sm shadow-2xl text-[#F5F3EE] my-auto overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Tutup detail paket"
          className="absolute top-4 right-4 z-20 p-2 bg-[#101114]/80 hover:bg-[#F02B35] text-white rounded-sm border border-white/10 transition-colors backdrop-blur-xs"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image Section */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#101114]">
          <Image
            src={packageData.imageUrl}
            alt={packageData.imageAlt}
            fill
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17191E] via-[#17191E]/50 to-transparent" />

          {/* Badges on Hero */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
            <DifficultyBadge difficulty={packageData.difficulty} />
            <span className="px-2.5 py-1 text-xs font-heading font-semibold uppercase tracking-wider bg-black/60 border border-white/15 text-neutral-200 rounded-xs backdrop-blur-xs">
              {packageData.region}
            </span>
            {packageData.duration && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-heading uppercase tracking-wider bg-black/60 border border-white/15 text-neutral-300 rounded-xs backdrop-blur-xs">
                <Clock className="w-3.5 h-3.5 text-[#FF6A24]" />
                {packageData.duration}
              </span>
            )}
            {typeof packageData.bookingCount === 'number' && packageData.bookingCount > 0 && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-heading font-semibold uppercase tracking-wider bg-[#F02B35]/90 border border-[#F02B35] text-white rounded-xs backdrop-blur-xs">
                <Flame className="w-3.5 h-3.5 text-[#D7FF3F]" />
                {packageData.bookingCount}+ sudah memesan
              </span>
            )}
          </div>
        </div>

        {/* Content Container */}
        <div className="p-5 sm:p-7 space-y-6 max-h-[calc(85vh-16rem)] overflow-y-auto">
          {/* Header Info */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FF6A24] uppercase tracking-wider mb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{packageData.location}</span>
            </div>
            <h3 id="modal-package-title" className="text-2xl sm:text-3xl font-heading font-bold uppercase tracking-tight text-white">
              {packageData.name}
            </h3>
            <p className="mt-2 text-sm text-[#F5F3EE]/80 leading-relaxed">
              {packageData.longDescription || packageData.shortDescription}
            </p>
          </div>

          {/* Transparent Operational Notice */}
          <div className="p-3.5 rounded-xs bg-[#101114] border border-[#2D323B] flex items-start gap-3 text-xs text-neutral-300">
            <AlertTriangle className="w-4 h-4 text-[#FF6A24] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-white">Status Operasional & Jadwal: </span>
              {packageData.operationalNotice || 'Jadwal, izin simaksi kawasan, dan kuota keberangkatan wajib dikonfirmasi bersama tim NEKAT.'}
            </div>
          </div>

          {/* Highlights */}
          {packageData.highlights && packageData.highlights.length > 0 && (
            <div>
              <h4 className="text-xs font-heading font-bold uppercase tracking-wider text-neutral-400 mb-3 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[#D7FF3F]" />
                Highlight Petualangan
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-neutral-300">
                {packageData.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 bg-[#101114]/50 p-2.5 rounded-xs border border-white/5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D7FF3F] shrink-0 mt-1.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Fitness Requirement */}
          {packageData.fitnessRequirement && (
            <div className="p-4 rounded-xs bg-[#20232A] border border-[#2D323B]">
              <h4 className="text-xs font-heading font-bold uppercase tracking-wider text-[#FF6A24] mb-1.5 flex items-center gap-1.5">
                <Activity className="w-4 h-4" />
                Kualifikasi Kebugaran & Fisik
              </h4>
              <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed">
                {packageData.fitnessRequirement}
              </p>
            </div>
          )}

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {packageData.includedItems && (
              <div className="p-4 rounded-xs bg-[#101114] border border-[#2D323B]">
                <h4 className="text-xs font-heading font-bold uppercase tracking-wider text-green-400 mb-2.5 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  Dukungan & Fasilitas Terkoordinasi
                </h4>
                <ul className="space-y-1.5 text-xs text-neutral-300">
                  {packageData.includedItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-green-400 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {packageData.excludedItems && (
              <div className="p-4 rounded-xs bg-[#101114] border border-[#2D323B]">
                <h4 className="text-xs font-heading font-bold uppercase tracking-wider text-neutral-400 mb-2.5 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-neutral-400" />
                  Belum Termasuk / Mandiri
                </h4>
                <ul className="space-y-1.5 text-xs text-neutral-400">
                  {packageData.excludedItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-neutral-500 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Preparation & Safety Notes */}
          {packageData.safetyNotes && packageData.safetyNotes.length > 0 && (
            <div className="p-4 rounded-xs bg-[#F02B35]/10 border border-[#F02B35]/30">
              <h4 className="text-xs font-heading font-bold uppercase tracking-wider text-[#FF636B] mb-2 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-[#F02B35]" />
                Protokol Keselamatan & Kondisi Alam
              </h4>
              <ul className="space-y-1.5 text-xs text-neutral-300">
                {packageData.safetyNotes.map((note, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#F02B35] shrink-0 font-bold">!</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Preparation tips if available */}
          {packageData.preparation && packageData.preparation.length > 0 && (
            <div className="p-4 rounded-xs bg-[#101114] border border-[#2D323B]">
              <h4 className="text-xs font-heading font-bold uppercase tracking-wider text-neutral-300 mb-2 flex items-center gap-1.5">
                <Luggage className="w-4 h-4 text-[#D7FF3F]" />
                Persiapan Sebelum Hari-H
              </h4>
              <ul className="space-y-1 text-xs text-neutral-400">
                {packageData.preparation.map((prep, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#D7FF3F]">•</span>
                    <span>{prep}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Ulasan & rating peserta (Firestore) */}
          <div className="border-t border-[#2D323B] pt-5">
            <ReviewsPanel packageSlug={packageData.slug} packageName={packageData.name} />
          </div>
        </div>

        {/* Modal Footer with Price Status & CTA */}
        <div className="p-4 sm:p-5 bg-[#101114] border-t border-[#2D323B] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="block text-xs uppercase tracking-wider text-neutral-400 font-heading">
              Estimasi Biaya & Jadwal
            </span>
            <span className="text-sm font-semibold text-[#D7FF3F]">
              {packageData.priceNote || 'Konfirmasi langsung dengan tim NEKAT'}
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
              className="w-1/3 sm:w-auto"
            >
              TUTUP
            </Button>
            <Button
              variant="primary"
              size="md"
              className="w-2/3 sm:w-auto"
              icon={<MessageSquare className="w-4 h-4" />}
              onClick={() => onConsult(packageData)}
            >
              KONSULTASI PAKET INI
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
