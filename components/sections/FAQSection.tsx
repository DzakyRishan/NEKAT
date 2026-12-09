'use client';

import React, { useState } from 'react';
import { FAQItemData } from '@/types';
import { SectionHeading } from '../ui/SectionHeading';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQSectionProps {
  faqs: FAQItemData[];
}

export const FAQSection: React.FC<FAQSectionProps> = ({ faqs }) => {
  const [openIds, setOpenIds] = useState<string[]>(['faq-1']);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#17191E] border-b border-[#2D323B]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionHeading
            align="center"
            badge="PERTANYAAN UMUM"
            title="HAL PENTING SEBELUM UJI NYALI"
            subtitle="Transparansi adalah kunci kenyamanan ekspedisi. Temukan jawaban seputar alur booking, kebugaran, dan manajemen risiko di sini."
          />
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className="rounded-sm bg-[#101114] border border-[#2D323B] overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-content-${faq.id}`}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors focus:outline-none focus:ring-1 focus:ring-[#F02B35]"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-[#FF6A24] shrink-0" />
                    <span className="font-heading font-bold text-sm sm:text-base uppercase tracking-tight text-white">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#F02B35]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-content-${faq.id}`}
                    role="region"
                    aria-labelledby={faq.id}
                    className="p-4 sm:p-5 pt-0 text-xs sm:text-sm text-neutral-300 leading-relaxed border-t border-[#2D323B]/60 bg-[#14161A]/50"
                  >
                    <p>{faq.answer}</p>
                    {faq.category && (
                      <span className="inline-block mt-3 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-white/5 text-neutral-400 rounded-xs">
                        Kategori: {faq.category}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions note */}
        <div className="mt-8 text-center text-xs text-neutral-400">
          Punya pertanyaan spesifik seputar jalur atau rute khusus?{' '}
          <a
            href="#kontak"
            className="text-[#F02B35] font-heading uppercase tracking-wider font-semibold hover:underline"
          >
            Konsultasikan langsung dengan tim NEKAT di bawah →
          </a>
        </div>
      </div>
    </section>
  );
};
