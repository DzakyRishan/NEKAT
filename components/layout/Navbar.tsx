'use client';

import React, { useState, useEffect } from 'react';
import { BRAND_CONFIG } from '@/config/brand';
import { Menu, X, Compass } from 'lucide-react';
import { UserMenu } from '../auth/UserMenu';
import type { SessionUser } from '@/types';

interface NavbarProps {
  /** Tidak dipakai lagi sejak tombol "Konsultasi Petualangan" di navbar dihapus. */
  onDirectConsult?: () => void;
  user: SessionUser | null;
}

export const Navbar: React.FC<NavbarProps> = ({ user }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#101114]/95 backdrop-blur-md border-b border-[#2D323B] shadow-xl shadow-black/40 py-3'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-4 sm:py-5 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo Wordmark */}
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#beranda');
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="Kembali ke atas beranda NEKAT"
          >
            <img
              src="/images/nekat-logo.png"
              alt="Logo NEKAT"
              width={160}
              height={96}
              className="h-9 sm:h-11 w-auto group-hover:scale-105 transition-transform drop-shadow-md"
            />
            <span className="sr-only">NEKAT Indonesia Adventure</span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {BRAND_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="px-3 py-1.5 text-xs font-heading font-semibold uppercase tracking-wider text-[#F5F3EE]/80 hover:text-white hover:bg-white/5 rounded-xs transition-colors focus:outline-none focus:ring-1 focus:ring-[#F02B35]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action: Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <UserMenu user={user} />
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 text-neutral-300 hover:text-white hover:bg-white/10 rounded-sm transition-colors focus:outline-none focus:ring-1 focus:ring-[#F02B35]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 pb-6 border-t border-[#2D323B] bg-[#101114] animate-in fade-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col space-y-1">
              {BRAND_CONFIG.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="px-4 py-3 text-sm font-heading font-bold uppercase tracking-wider text-neutral-200 hover:text-[#F02B35] hover:bg-white/5 rounded-xs transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <Compass className="w-4 h-4 text-neutral-500" />
                </a>
              ))}
            </nav>

            <div className="mt-5 px-4 pt-4 border-t border-[#2D323B]/60">
              <UserMenu user={user} fullWidth />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
