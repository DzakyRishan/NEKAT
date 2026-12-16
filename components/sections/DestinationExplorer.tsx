'use client';

import React from 'react';
import Image from 'next/image';
import { RegionId, IndonesianDestination, AdventurePackage } from '@/types';
import { SectionHeading } from '../ui/SectionHeading';
import { MapPin, ArrowRight } from 'lucide-react';

interface DestinationExplorerProps {
  destinations: IndonesianDestination[];
  packages: AdventurePackage[];
  onSelectRegion: (region: RegionId) => void;
  onOpenPackage?: (pkg: AdventurePackage) => void;
}

export const DestinationExplorer: React.FC<DestinationExplorerProps> = ({
  destinations,
  packages,
  onSelectRegion,
  onOpenPackage,
}) => {
  return (
    <section id="destinasi" className="py-20 lg:py-28 bg-[#17191E] border-b border-[#2D323B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            badge="GEOGRAFI PETUALANGAN"
            title="BENTANG ALAM DARI SABANG SAMPAI MERAUKE"
            subtitle="Indonesia bukan bentang alam datar. Dari palung samudra terdalam hingga gletser khatulistiwa, temukan karakter unik di setiap pulau."
          />
        </div>

        {/* Geographic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => {
            const regionPackages = packages.filter((p) => p.region === dest.region);

            return (
            <div
              key={dest.id}
              className="group relative flex flex-col justify-between bg-[#101114] border border-[#2D323B] hover:border-[#FF6A24] rounded-sm overflow-hidden transition-all duration-300 shadow-md"
            >
              {/* Region Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <Image
                  src={dest.imageUrl}
                  alt={dest.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-transparent to-black/40" />

                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-heading font-bold uppercase tracking-wider bg-black/75 border border-white/10 text-white rounded-xs backdrop-blur-xs">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6A24]" />
                    {dest.region}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-heading font-semibold uppercase tracking-wider text-[#D7FF3F] block">
                    {dest.terrainType}
                  </span>
                  <h3 className="text-xl font-heading font-bold uppercase tracking-tight text-white group-hover:text-[#FF6A24] transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {dest.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#2D323B]/60 space-y-3">
                  <div>
                    <span className="text-[10px] font-heading uppercase tracking-widest text-neutral-400 block mb-1.5">
                      Aktivitas Menantang ({regionPackages.length}):
                    </span>
                    {regionPackages.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {regionPackages.map((pkg) => (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => onOpenPackage ? onOpenPackage(pkg) : onSelectRegion(dest.region)}
                            className="px-2 py-0.5 text-[11px] bg-[#17191E] border border-white/10 hover:border-[#F02B35] text-neutral-200 hover:text-white rounded-xs transition-colors text-left cursor-pointer"
                          >
                            {pkg.name}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[11px] text-neutral-500 italic">
                        Belum ada paket di wilayah ini.
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => onSelectRegion(dest.region)}
                    className="w-full flex items-center justify-between pt-2 text-xs font-heading uppercase tracking-wider text-neutral-300 hover:text-[#F02B35] transition-colors cursor-pointer group/btn"
                  >
                    <span>LIHAT PAKET WILAYAH INI</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform text-[#F02B35]" />
                  </button>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
