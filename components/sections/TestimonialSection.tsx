'use client';

import React, { useEffect, useState } from 'react';
import { firebaseEnabled } from '@/lib/firebase';
import { watchTopReviews, type Review } from '@/lib/reviews';
import { SectionHeading } from '../ui/SectionHeading';
import { StarRating } from '../ui/StarRating';
import { ReviewAvatar } from '../ui/ReviewAvatar';
import { Quote } from 'lucide-react';
import type { AdventurePackage } from '@/types';

interface TestimonialSectionProps {
  packages: AdventurePackage[];
}

/**
 * Blok "Kata Mereka yang Sudah Nekat" di halaman utama.
 * Menampilkan ulasan bintang 4-5 dari semua paket (Firestore).
 * Seluruh section disembunyikan kalau belum ada ulasan bagus.
 */
export const TestimonialSection: React.FC<TestimonialSectionProps> = ({ packages }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  // Firestore mati: langsung dianggap selesai memuat (section tidak dirender).
  const [ready, setReady] = useState(!firebaseEnabled);

  useEffect(() => {
    if (!firebaseEnabled) return;
    const unsub = watchTopReviews(
      (rows) => {
        setReviews(rows.slice(0, 6));
        setReady(true);
      },
      (err) => {
        console.error('[testimonial] gagal memuat:', err);
        setReady(true);
      }
    );
    return unsub;
  }, []);

  const nameBySlug = React.useMemo(() => {
    const m = new Map<string, string>();
    packages.forEach((p) => m.set(p.slug, p.name));
    return m;
  }, [packages]);

  // Belum siap atau belum ada ulasan bagus: jangan render apa-apa.
  if (!ready || reviews.length === 0) return null;

  return (
    <section id="ulasan" className="py-20 lg:py-28 bg-[#101114] border-b border-[#2D323B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="KATA MEREKA YANG SUDAH NEKAT"
          subtitle="Ulasan asli dari peserta yang sudah mencoba petualangan NEKAT. Masuk dan beri ratingmu sendiri lewat halaman detail tiap paket."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <figure
              key={r.id}
              className="relative p-5 rounded-sm bg-[#17191E] border border-[#2D323B] flex flex-col gap-3"
            >
              <Quote className="w-7 h-7 text-[#F02B35]/40" />
              <StarRating value={r.rating} size={16} />
              <blockquote className="text-sm text-neutral-200 leading-relaxed grow whitespace-pre-line">
                &ldquo;{r.comment}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-2.5 pt-3 border-t border-[#2D323B]">
                <ReviewAvatar name={r.author} photo={r.authorPhoto} size={36} />
                <div>
                  <p className="text-sm font-semibold text-white leading-tight">{r.author}</p>
                  <p className="text-[11px] text-[#D7FF3F]">
                    {nameBySlug.get(r.packageSlug) ?? 'Paket NEKAT'}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
