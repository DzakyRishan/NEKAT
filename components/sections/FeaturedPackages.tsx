'use client';

import React, { useState, useMemo } from 'react';
import { ADVENTURE_PACKAGES } from '@/data/packages';
import {
  AdventurePackage,
  ActivityCategoryId,
  RegionId,
  DifficultyLevel,
} from '@/types';
import { SectionHeading } from '../ui/SectionHeading';
import { AdventureCard } from '../ui/AdventureCard';
import { Button } from '../ui/Button';
import {
  Search,
  Filter,
  RotateCcw,
  Sparkles,
  Layers,
  ChevronDown,
  X,
} from 'lucide-react';

interface FeaturedPackagesProps {
  onOpenDetail: (pkg: AdventurePackage) => void;
  onDirectConsult: (pkg: AdventurePackage) => void;
  selectedCategoryFilter: ActivityCategoryId | 'all';
  onCategoryFilterChange: (cat: ActivityCategoryId | 'all') => void;
  selectedRegionFilter: RegionId | 'all';
  onRegionFilterChange: (reg: RegionId | 'all') => void;
}

export const FeaturedPackages: React.FC<FeaturedPackagesProps> = ({
  onOpenDetail,
  onDirectConsult,
  selectedCategoryFilter,
  onCategoryFilterChange,
  selectedRegionFilter,
  onRegionFilterChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'all'>('all');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Categories config
  const categoryOptions: { label: string; value: ActivityCategoryId | 'all' }[] = [
    { label: 'Semua Aktivitas', value: 'all' },
    { label: 'Mountain & Trekking', value: 'mountain' },
    { label: 'Water Adventure', value: 'water' },
    { label: 'Air Adventure', value: 'air' },
    { label: 'Rock & Climb', value: 'rock' },
    { label: 'Off-Road & Expedition', value: 'offroad' },
    { label: 'Ocean Adventure', value: 'ocean' },
  ];

  const regionOptions: { label: string; value: RegionId | 'all' }[] = [
    { label: 'Semua Wilayah', value: 'all' },
    { label: 'Sumatera', value: 'Sumatera' },
    { label: 'Jawa', value: 'Jawa' },
    { label: 'Bali & Nusa Tenggara', value: 'Bali & Nusa Tenggara' },
    { label: 'Kalimantan', value: 'Kalimantan' },
    { label: 'Sulawesi', value: 'Sulawesi' },
    { label: 'Maluku & Papua', value: 'Maluku & Papua' },
  ];

  const difficultyOptions: { label: string; value: DifficultyLevel | 'all' }[] = [
    { label: 'Semua Tantangan', value: 'all' },
    { label: 'Menengah', value: 'MENENGAH' },
    { label: 'Menantang', value: 'MENANTANG' },
    { label: 'Ekstrem', value: 'EKSTREM' },
  ];

  // Filtered packages
  const filteredPackages = useMemo(() => {
    return ADVENTURE_PACKAGES.filter((pkg) => {
      // Category filter
      if (selectedCategoryFilter !== 'all' && pkg.activityCategory !== selectedCategoryFilter) {
        return false;
      }
      // Region filter
      if (selectedRegionFilter !== 'all' && pkg.region !== selectedRegionFilter) {
        return false;
      }
      // Difficulty filter
      if (selectedDifficulty !== 'all' && pkg.difficulty !== selectedDifficulty) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = pkg.name.toLowerCase().includes(query);
        const matchLocation = pkg.location.toLowerCase().includes(query);
        const matchDesc = pkg.shortDescription.toLowerCase().includes(query);
        if (!matchName && !matchLocation && !matchDesc) return false;
      }
      return true;
    });
  }, [selectedCategoryFilter, selectedRegionFilter, selectedDifficulty, searchQuery]);

  const hasActiveFilters =
    selectedCategoryFilter !== 'all' ||
    selectedRegionFilter !== 'all' ||
    selectedDifficulty !== 'all' ||
    searchQuery.trim().length > 0;

  const resetAllFilters = () => {
    onCategoryFilterChange('all');
    onRegionFilterChange('all');
    setSelectedDifficulty('all');
    setSearchQuery('');
  };

  return (
    <section id="paket" className="py-20 lg:py-28 bg-[#101114] border-b border-[#2D323B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            badge="FEATURED ADVENTURES"
            title="BERANI SAMPAI BATAS MANA?"
            subtitle="Pilih tantanganmu. Temukan sudut Indonesia yang belum pernah kamu rasakan."
          />

          <div className="text-xs text-neutral-400 bg-[#17191E] border border-[#2D323B] p-3 rounded-xs max-w-sm">
            <span className="font-semibold text-[#D7FF3F] block font-heading uppercase">
              Catatan Validasi Lapangan:
            </span>
            Seluruh paket merupakan contoh kurasi rute destinasi nyata. Detail harga & izin dikonfirmasi bersama tim operasional.
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#17191E] border border-[#2D323B] p-4 sm:p-5 rounded-sm mb-8 space-y-4 shadow-xl">
          {/* Top Row: Search Input & Mobile Filter Toggle */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari petualangan atau lokasi (misal: Rinjani, Ayung, Citatah)..."
                className="w-full bg-[#101114] border border-[#2D323B] rounded-xs pl-10 pr-10 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F02B35]"
                aria-label="Cari nama paket atau lokasi"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="sm:hidden flex items-center justify-between w-full px-4 py-2.5 bg-[#20232A] border border-[#2D323B] rounded-xs text-xs font-heading uppercase text-white"
            >
              <span className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-[#F02B35]" />
                Filter & Kategori {hasActiveFilters && '(Aktif)'}
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showMobileFilters ? 'rotate-180' : ''}`} />
            </button>

            {/* Reset Button (Desktop) */}
            {hasActiveFilters && (
              <Button
                variant="outline"
                size="sm"
                onClick={resetAllFilters}
                icon={<RotateCcw className="w-3.5 h-3.5" />}
                className="hidden sm:inline-flex text-xs shrink-0"
              >
                RESET FILTER
              </Button>
            )}
          </div>

          {/* Desktop Filter Pills */}
          <div className={`space-y-4 ${showMobileFilters ? 'block' : 'hidden sm:block'}`}>
            {/* Category Filter Pills */}
            <div>
              <span className="block text-[11px] font-heading font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                Kategori Aktivitas:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {categoryOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => onCategoryFilterChange(opt.value)}
                    className={`px-3 py-1.5 text-xs font-heading uppercase tracking-wider rounded-xs transition-colors border ${
                      selectedCategoryFilter === opt.value
                        ? 'bg-[#F02B35] border-[#F02B35] text-white font-bold shadow-md shadow-[#F02B35]/20'
                        : 'bg-[#101114] border-[#2D323B] text-neutral-300 hover:border-neutral-500 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Secondary Filters: Region & Difficulty */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#2D323B]/60">
              {/* Region Filter */}
              <div>
                <label htmlFor="filter-region" className="block text-[11px] font-heading font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                  Wilayah / Destinasi:
                </label>
                <select
                  id="filter-region"
                  value={selectedRegionFilter}
                  onChange={(e) => onRegionFilterChange(e.target.value as RegionId | 'all')}
                  className="w-full bg-[#101114] border border-[#2D323B] rounded-xs px-3 py-2 text-xs text-white focus:outline-none focus:border-[#F02B35]"
                >
                  {regionOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Difficulty Filter */}
              <div>
                <label htmlFor="filter-diff" className="block text-[11px] font-heading font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                  Tingkat Tantangan:
                </label>
                <select
                  id="filter-diff"
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value as DifficultyLevel | 'all')}
                  className="w-full bg-[#101114] border border-[#2D323B] rounded-xs px-3 py-2 text-xs text-white focus:outline-none focus:border-[#F02B35]"
                >
                  {difficultyOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mobile Reset button */}
            {hasActiveFilters && (
              <div className="sm:hidden pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetAllFilters}
                  icon={<RotateCcw className="w-3.5 h-3.5" />}
                  className="w-full text-xs"
                >
                  RESET SEMUA FILTER
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-neutral-400 mb-6">
          <div className="flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-[#D7FF3F]" />
            <span>
              Menampilkan <strong className="text-white font-mono">{filteredPackages.length}</strong> paket petualangan
            </span>
          </div>
          {hasActiveFilters && (
            <span className="text-[11px] text-[#FF6A24] font-heading uppercase">
              Filter diterapkan
            </span>
          )}
        </div>

        {/* Packages Cards Grid or Empty State */}
        {filteredPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredPackages.map((pkg) => (
              <AdventureCard
                key={pkg.id}
                packageData={pkg}
                onOpenDetail={onOpenDetail}
                onDirectConsult={onDirectConsult}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#17191E] border border-[#2D323B] rounded-sm p-12 text-center max-w-xl mx-auto space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#F02B35]/20 border border-[#F02B35]/40 flex items-center justify-center text-[#F02B35] mx-auto">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-heading font-bold uppercase text-white">
              Tidak Ada Petualangan yang Cocok
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400">
              Tidak ditemukan paket yang sesuai dengan kriteria filter atau pencarian Anda. Coba ubah kata kunci atau reset filter untuk melihat seluruh koleksi.
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={resetAllFilters}
              icon={<RotateCcw className="w-4 h-4" />}
            >
              TAMPILKAN SEMUA PAKET
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
