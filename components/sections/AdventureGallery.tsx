'use client';

import React from 'react';
import Image from 'next/image';
import { GalleryItem } from '@/types';
import { SectionHeading } from '../ui/SectionHeading';
import { Maximize2, MapPin } from 'lucide-react';

interface AdventureGalleryProps {
  items: GalleryItem[];
  onOpenLightbox: (index: number) => void;
}

export const AdventureGallery: React.FC<AdventureGalleryProps> = ({
  items,
  onOpenLightbox,
}) => {
  return (
    <section className="py-20 lg:py-28 bg-[#17191E] border-b border-[#2D323B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            badge="VISUAL EXPEDITION ARCHIVE"
            title="DOKUMENTASI VISUAL LAPANGAN"
            subtitle="Potret otentik bentang alam nusantara dan aksi para petualang di puncak, arus sungai liar, tebing kapur, dan ombak samudra."
          />
        </div>

        {/* Gallery Grid with Dynamic Asymmetric Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, index) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(index)}
              className="group relative h-80 rounded-sm overflow-hidden border border-[#2D323B] bg-[#101114] cursor-pointer shadow-md hover:border-[#F02B35] transition-all duration-300"
              role="button"
              tabIndex={0}
              aria-label={`Buka foto ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onOpenLightbox(index);
              }}
            >
              <Image
                src={item.imageUrl}
                alt={item.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-[#101114]/40 to-transparent opacity-85 group-hover:opacity-60 transition-opacity duration-300" />

              {/* Top Action Icon */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="p-2 rounded-xs bg-black/70 text-white border border-white/10 flex items-center justify-center">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-4 left-4 right-4 z-10 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-heading font-semibold uppercase tracking-wider text-[#D7FF3F]">
                  <MapPin className="w-3 h-3 text-[#FF6A24]" />
                  <span>{item.location}</span>
                </div>
                <h4 className="text-base font-heading font-bold uppercase tracking-tight text-white group-hover:text-[#FF6A24] transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-neutral-300 line-clamp-1">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
