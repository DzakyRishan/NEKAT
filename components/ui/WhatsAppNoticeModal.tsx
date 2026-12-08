'use client';

import React, { useState, useEffect } from 'react';
import { X, Copy, Check, MessageSquare, AlertCircle } from 'lucide-react';
import { Button } from './Button';

interface WhatsAppNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  sourceContext?: string;
}

export const WhatsAppNoticeModal: React.FC<WhatsAppNoticeModalProps> = ({
  isOpen,
  onClose,
  message,
  sourceContext,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback if clipboard API not permitted
      const textArea = document.createElement('textarea');
      textArea.value = message;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#17191E] border border-[#2D323B] rounded-sm p-6 sm:p-7 shadow-2xl text-[#F5F3EE] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Tutup dialog"
          className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white rounded-sm hover:bg-white/5 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-sm bg-[#F02B35]/20 border border-[#F02B35]/40 flex items-center justify-center text-[#F02B35] shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 id="wa-modal-title" className="text-xl font-heading font-bold uppercase tracking-tight">
              Format Konsultasi Terbentuk
            </h3>
            <p className="text-xs text-neutral-400">
              {sourceContext ? `Konteks: ${sourceContext}` : 'Siap dikirim ke admin NEKAT'}
            </p>
          </div>
        </div>

        <div className="p-3.5 mb-4 rounded-xs bg-[#FF6A24]/10 border border-[#FF6A24]/30 text-xs text-[#F5F3EE]/90 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-[#FF6A24] shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-white">Catatan Konfigurasi Nomor: </span>
            Nomor WhatsApp resmi NEKAT saat ini berstatus placeholder untuk keperluan validasi prototipe.
            Silakan salin draf konsultasi di bawah ini untuk disimpan atau diteruskan.
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-xs font-heading uppercase tracking-wider text-neutral-400 mb-2">
            Isi Pesan Konsultasi:
          </label>
          <div className="p-4 bg-[#101114] border border-[#2D323B] rounded-xs font-mono text-xs leading-relaxed text-neutral-200 whitespace-pre-wrap select-all max-h-56 overflow-y-auto">
            {message}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="primary"
            className="w-full sm:flex-1"
            onClick={handleCopy}
            icon={copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          >
            {copied ? 'BERHASIL DISALIN!' : 'SALIN PESAN KONSULTASI'}
          </Button>
          <Button variant="secondary" onClick={onClose} className="w-full sm:w-auto">
            TUTUP
          </Button>
        </div>
      </div>
    </div>
  );
};
