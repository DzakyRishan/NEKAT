'use client';

import React, { useEffect, useCallback } from 'react';
import Image from 'next/image';
import { GalleryItem } from '@/data/gallery';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

interface ImageLightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onSelectIndex,
}) => {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;

  const handlePrev = useCallback(() => {
    if (currentIndex === null) return;
    const prev = currentIndex === 0 ? items.length - 1 : currentIndex - 1;
    onSelectIndex(prev);
  }, [currentIndex, items.length, onSelectIndex]);

  const handleNext = useCallback(() => {
    if (currentIndex === null) return;
    const next = currentIndex === items.length - 1 ? 0 : currentIndex + 1;
    onSelectIndex(next);
  }, [currentIndex, items.length, onSelectIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || currentIndex === null) return null;

  const currentItem = items[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 sm:p-6 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Top Bar with counter & close */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-auto">
        <span className="text-xs font-mono bg-white/10 px-3 py-1 rounded-xs text-neutral-300">
          {currentIndex + 1} / {items.length}
        </span>
        <button
          onClick={onClose}
          aria-label="Tutup foto galeri"
          className="p-2.5 rounded-sm bg-white/10 hover:bg-[#F02B35] text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Prev Navigation Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        aria-label="Foto sebelumnya"
        className="absolute left-2 sm:left-6 z-20 p-3 rounded-sm bg-white/10 hover:bg-white/20 text-white transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next Navigation Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        aria-label="Foto berikutnya"
        className="absolute right-2 sm:right-6 z-20 p-3 rounded-sm bg-white/10 hover:bg-white/20 text-white transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Center Main Stage */}
      <div
        className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-[55vh] sm:h-[70vh] rounded-sm overflow-hidden bg-black/40">
          <Image
            src={currentItem.imageUrl}
            alt={currentItem.imageAlt}
            fill
            className="object-contain"
            sizes="(max-width: 1200px) 100vw, 1200px"
            priority
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Caption bar */}
        <div className="w-full mt-3 p-3 sm:p-4 bg-[#17191E]/90 border border-[#2D323B] rounded-xs text-[#F5F3EE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#FF6A24] uppercase tracking-wider">
              <span className="text-[#D7FF3F]">{currentItem.category}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-neutral-300">
                <MapPin className="w-3 h-3 text-[#FF6A24]" />
                {currentItem.location}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-heading font-bold uppercase tracking-tight text-white mt-0.5">
              {currentItem.title}
            </h4>
            <p className="text-xs sm:text-sm text-neutral-300 mt-1">
              {currentItem.caption}
            </p>
          </div>
          <span className="text-[11px] text-neutral-500 font-mono italic shrink-0">
            Dokumentasi Kurasi Petualangan NEKAT
          </span>
        </div>
      </div>
    </div>
  );
};
