'use client';

import React from 'react';
import Image from 'next/image';
import { ADVENTURE_CATEGORIES } from '@/data/categories';
import { ActivityCategoryId } from '@/types';
import { SectionHeading } from '../ui/SectionHeading';
import { ArrowUpRight } from 'lucide-react';

interface AdventureCategoriesProps {
  onSelectCategory: (categoryId: ActivityCategoryId) => void;
}

export const AdventureCategories: React.FC<AdventureCategoriesProps> = ({
  onSelectCategory,
}) => {
  return (
    <section id="petualangan" className="py-20 lg:py-28 bg-[#101114] border-b border-[#2D323B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            badge="KATEGORI PETUALANGAN"
            title="ENAM ARENA UJI NYALI NUSANTARA"
            subtitle="Pilih elemen tantanganmu: dari puncak gunung es di khatulistiwa, jeram air deras, hingga melayang di udara bebas."
          />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVENTURE_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="group relative flex flex-col justify-between h-96 p-6 sm:p-7 rounded-sm overflow-hidden border border-[#2D323B] hover:border-[#F02B35] transition-all duration-300 cursor-pointer shadow-lg bg-[#17191E]"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onSelectCategory(cat.id);
              }}
              aria-label={`Jelajahi paket kategori ${cat.name}`}
            >
              {/* Background Image with Hover Scale */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={cat.imageUrl}
                  alt={cat.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-[#101114]/65 to-black/30 group-hover:via-[#101114]/50 transition-all duration-300" />
              </div>

              {/* Top Row: Category Number & Action Indicator */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-heading text-lg font-bold text-[#D7FF3F] bg-black/60 px-2.5 py-0.5 rounded-xs border border-white/10 backdrop-blur-xs">
                  {cat.number}
                </span>
                <div className="w-9 h-9 rounded-full bg-black/60 border border-white/20 group-hover:bg-[#F02B35] group-hover:border-[#F02B35] flex items-center justify-center text-white transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>

              {/* Bottom Row: Content */}
              <div className="relative z-10 space-y-2">
                <span className="text-[11px] font-heading font-semibold uppercase tracking-wider text-[#FF6A24]">
                  {cat.tagline}
                </span>
                <h3 className="text-2xl font-heading font-bold uppercase tracking-tight text-white group-hover:text-[#F5F3EE] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>

                <div className="pt-2 text-[11px] font-mono text-neutral-400 border-t border-white/10 flex items-center justify-between">
                  <span>Destinasi:</span>
                  <span className="text-neutral-200 font-semibold truncate max-w-[70%]">
                    {cat.featuredDestinations}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
