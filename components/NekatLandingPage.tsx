'use client';

import React, { useState } from 'react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

import { HeroSection } from '@/components/sections/HeroSection';
import { IntroSection } from '@/components/sections/IntroSection';
import { AdventureCategories } from '@/components/sections/AdventureCategories';
import { FeaturedPackages } from '@/components/sections/FeaturedPackages';
import { DestinationExplorer } from '@/components/sections/DestinationExplorer';
import { WhyNekatSection } from '@/components/sections/WhyNekatSection';
import { SafetySection } from '@/components/sections/SafetySection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { AdventureGallery } from '@/components/sections/AdventureGallery';
import { TrustSection } from '@/components/sections/TrustSection';
import { TestimonialSection } from '@/components/sections/TestimonialSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { FinalCTASection } from '@/components/sections/FinalCTASection';

import { PackageDetailModal } from '@/components/ui/PackageDetailModal';
import { ImageLightbox } from '@/components/ui/ImageLightbox';
import { WhatsAppNoticeModal } from '@/components/ui/WhatsAppNoticeModal';

import { AdventurePackage, ActivityCategoryId, RegionId, LandingData, SessionUser } from '@/types';
import { buildConsultationMessage, getWhatsAppUrl } from '@/lib/whatsapp';

interface NekatLandingPageProps {
  data: LandingData;
  /** null = pengunjung belum login. Halaman tetap bisa dilihat tanpa login. */
  user: SessionUser | null;
}

export function NekatLandingPage({ data, user }: NekatLandingPageProps) {
  // Category & Region filter states
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategoryId | 'all'>('all');
  const [selectedRegion, setSelectedRegion] = useState<RegionId | 'all'>('all');

  // Modal states
  const [detailModalPackage, setDetailModalPackage] = useState<AdventurePackage | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // WhatsApp Notice Modal state
  const [noticeModalOpen, setNoticeModalOpen] = useState(false);
  const [noticeMessage, setNoticeMessage] = useState('');
  const [noticeContext, setNoticeContext] = useState('');

  // Selected package for inquiry form preselection
  const [preselectedPackageName, setPreselectedPackageName] = useState<string>('');
  const [preselectedDestinationName, setPreselectedDestinationName] = useState<string>('');

  // Handler for category selection from AdventureCategories section
  const handleSelectCategory = (catId: ActivityCategoryId) => {
    setSelectedCategory(catId);
    const targetElement = document.querySelector('#paket');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handler for region selection from DestinationExplorer section
  const handleSelectRegion = (region: RegionId) => {
    setSelectedRegion(region);
    const targetElement = document.querySelector('#paket');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll ke formulir konsultasi (#kontak) di bagian bawah halaman
  const scrollToConsultForm = () => {
    const el = document.querySelector('#kontak');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Handler when user triggers consultation from navbar or footer
  const handleGeneralConsult = () => {
    scrollToConsultForm();
  };

  // Handler when user triggers consultation on a specific package card or inside the modal
  const handlePackageConsult = (pkg: AdventurePackage) => {
    // Also sync the inquiry form at the bottom
    setPreselectedPackageName(pkg.name);
    const matchedDest =
      data.destinations.find((d) => d.relatedPackageSlug === pkg.slug || d.region === pkg.region)?.name ?? '';
    setPreselectedDestinationName(matchedDest);

    const message = buildConsultationMessage({
      source: 'package_card',
      packageName: pkg.name,
      location: pkg.location,
    });

    const { url, isConfigured } = getWhatsAppUrl(message);

    if (isConfigured && url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      setNoticeMessage(message);
      setNoticeContext(pkg.name);
      setNoticeModalOpen(true);
    }
  };

  // Scroll to #paket from hero
  const handleExploreScroll = () => {
    const el = document.querySelector('#paket');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll to #kontak from hero
  const handleHeroConsult = () => {
    const el = document.querySelector('#kontak');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Callback from InquiryForm when placeholder notice needs to be displayed
  const handleShowNotice = (message: string, context: string) => {
    setNoticeMessage(message);
    setNoticeContext(context);
    setNoticeModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#101114] text-[#F5F3EE]">
      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Sticky Navbar */}
      <Navbar onDirectConsult={handleGeneralConsult} user={user} />

      {/* 3. Hero Section */}
      <main className="flex-1">
        <HeroSection
          onExploreClick={handleExploreScroll}
          onConsultClick={handleHeroConsult}
        />

        {/* 4. Brand Positioning / Introduction */}
        <IntroSection />

        {/* 5. Adventure Categories */}
        <AdventureCategories categories={data.categories} onSelectCategory={handleSelectCategory} />

        {/* 6. Featured Adventure Packages & Interactive Filter */}
        <FeaturedPackages
          packages={data.packages}
          onOpenDetail={(pkg) => setDetailModalPackage(pkg)}
          onDirectConsult={handlePackageConsult}
          selectedCategoryFilter={selectedCategory}
          onCategoryFilterChange={(cat) => setSelectedCategory(cat)}
          selectedRegionFilter={selectedRegion}
          onRegionFilterChange={(reg) => setSelectedRegion(reg)}
        />

        {/* 7. Destination Explorer */}
        <DestinationExplorer
          destinations={data.destinations}
          packages={data.packages}
          onSelectRegion={handleSelectRegion}
          onOpenPackage={(pkg) => setDetailModalPackage(pkg)}
        />

        {/* 8. Why NEKAT / Brand Differentiators */}
        <WhyNekatSection />

        {/* 9. Safety-First Adventure Section */}
        <SafetySection />

        {/* 10. How It Works */}
        <HowItWorksSection />

        {/* 11. Visual Adventure Gallery */}
        <AdventureGallery
          items={data.gallery}
          onOpenLightbox={(index) => setLightboxIndex(index)}
        />

        {/* 12. Trust-Building Section (Non-testimonial honest principles) */}
        <TrustSection />

        {/* 12b. Ulasan peserta (Firestore) */}
        <TestimonialSection packages={data.packages} />

        {/* 13. FAQ Accordion */}
        <FAQSection faqs={data.faqs} />

        {/* 14. Final CTA & Inquiry Form */}
        <FinalCTASection
          packages={data.packages}
          destinations={data.destinations}
          onShowNoticeModal={handleShowNotice}
          user={user}
          preselectedPackage={preselectedPackageName}
          preselectedDestination={preselectedDestinationName}
        />
      </main>

      {/* 15. Complete Footer */}
      <Footer onDirectConsult={handleGeneralConsult} />

      {/* MODALS */}
      {/* Package Detail Modal */}
      <PackageDetailModal
        packageData={detailModalPackage}
        isOpen={detailModalPackage !== null}
        onClose={() => setDetailModalPackage(null)}
        onConsult={(pkg) => {
          setDetailModalPackage(null);
          handlePackageConsult(pkg);
        }}
      />

      {/* Lightbox for Gallery */}
      <ImageLightbox
        items={data.gallery}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(index) => setLightboxIndex(index)}
      />

      {/* Fallback WhatsApp Notice Modal */}
      <WhatsAppNoticeModal
        isOpen={noticeModalOpen}
        onClose={() => setNoticeModalOpen(false)}
        message={noticeMessage}
        sourceContext={noticeContext}
      />
    </div>
  );
}
