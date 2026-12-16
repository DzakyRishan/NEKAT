'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AdventurePackage } from '@/types';
import { DifficultyBadge } from './DifficultyBadge';
import { Button } from './Button';
import { MapPin, Clock, ArrowRight, MessageSquare, Flame, Users } from 'lucide-react';

interface AdventureCardProps {
  packageData: AdventurePackage;
  onOpenDetail: (pkg: AdventurePackage) => void;
  onDirectConsult: (pkg: AdventurePackage) => void;
}

export const AdventureCard: React.FC<AdventureCardProps> = ({
  packageData,
  onOpenDetail,
  onDirectConsult,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      className="group relative flex flex-col bg-[#17191E] border border-[#2D323B] hover:border-[#F02B35]/60 transition-all duration-300 rounded-sm overflow-hidden hover:shadow-xl hover:shadow-[#F02B35]/5"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onOpenDetail(packageData);
      }}
    >
      {/* Image Container with Fallback */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101114]">
        {!imageError ? (
          <Image
            src={packageData.imageUrl}
            alt={packageData.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-[#101114] text-neutral-500">
            <span className="font-heading uppercase text-xs tracking-wider text-[#FF6A24]">
              {packageData.location}
            </span>
            <span className="text-sm font-semibold text-neutral-300 mt-1 text-center">
              {packageData.name}
            </span>
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#17191E] via-transparent to-black/30" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
          <DifficultyBadge difficulty={packageData.difficulty} />
          <span className="px-2.5 py-1 text-[11px] font-heading uppercase tracking-wider bg-black/70 border border-white/10 text-neutral-200 rounded-xs backdrop-blur-xs">
            {packageData.region}
          </span>
        </div>

        {/* Bottom Chips: Duration & Popular Badge */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 z-10 pointer-events-none">
          {packageData.duration ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-mono bg-black/80 text-[#D7FF3F] border border-white/10 rounded-xs backdrop-blur-xs">
              <Clock className="w-3 h-3 text-[#D7FF3F]" />
              {packageData.duration}
            </span>
          ) : (
            <span />
          )}

          {packageData.featured && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-heading font-bold uppercase tracking-wider bg-[#F02B35] text-white rounded-xs shadow-md shadow-black/50">
              <Flame className="w-3 h-3 fill-current text-[#D7FF3F]" />
              Disukai Pengunjung
            </span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5 sm:p-6 justify-between space-y-4">
        <div className="space-y-2">
          {/* Location */}
          <div className="flex items-center gap-1 text-xs font-semibold text-[#FF6A24] uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{packageData.location}</span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-heading font-bold uppercase tracking-tight text-[#F5F3EE] group-hover:text-white transition-colors line-clamp-1">
            {packageData.name}
          </h3>

          {/* Description (max 2 sentences) */}
          <p className="text-xs sm:text-sm text-[#F5F3EE]/75 leading-relaxed line-clamp-2">
            {packageData.shortDescription}
          </p>
        </div>

        {/* Bottom Section: Popularity + Price note + CTAs */}
        <div className="pt-3 border-t border-[#2D323B] space-y-2.5">
          {typeof packageData.bookingCount === 'number' && packageData.bookingCount > 0 && (
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-heading uppercase tracking-wider text-neutral-400">
                {packageData.featured ? (
                  <Flame className="w-3.5 h-3.5 text-[#FF6A24]" />
                ) : (
                  <Users className="w-3.5 h-3.5 text-neutral-400" />
                )}
                Antusiasme
              </span>
              <span className="text-[11px] font-semibold text-white">
                <strong className="text-[#FF6A24] font-mono">{packageData.bookingCount}+</strong> petualang memesan
              </span>
            </div>
          )}

          <div className="flex items-center justify-between text-xs">
            <span className="font-heading uppercase tracking-wider text-neutral-400">Status Biaya</span>
            <span className="text-[11px] font-semibold text-[#D7FF3F] truncate max-w-[65%] text-right">
              {packageData.priceNote || 'Konfirmasi dengan tim NEKAT'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onOpenDetail(packageData)}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
              className="text-xs"
            >
              DETAIL
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => onDirectConsult(packageData)}
              icon={<MessageSquare className="w-3.5 h-3.5" />}
              className="text-xs"
            >
              TANYAKAN
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
};
