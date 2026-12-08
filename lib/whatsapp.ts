import { BRAND_CONFIG, isWhatsAppConfigured } from '@/config/brand';
import { InquiryFormData } from '@/types';

export interface WhatsAppConsultationPayload {
  source: 'navbar' | 'hero' | 'package_card' | 'package_modal' | 'inquiry_form' | 'footer';
  packageName?: string;
  location?: string;
  formData?: Partial<InquiryFormData>;
}

/**
 * Membentuk teks pesan WhatsApp terstandarisasi untuk konsultasi NEKAT
 */
export function buildConsultationMessage(payload: WhatsAppConsultationPayload): string {
  const { source, packageName, location, formData } = payload;

  const lines: string[] = [];
  lines.push('Halo Tim NEKAT, saya ingin berkonsultasi mengenai paket petualangan ekstrem Indonesia.');
  lines.push('');

  if (formData && formData.name) {
    lines.push(`• Nama: ${formData.name}`);
    if (formData.whatsapp) lines.push(`• No. Kontak: ${formData.whatsapp}`);
    if (formData.packageInterest) lines.push(`• Minat Paket/Aktivitas: ${formData.packageInterest}`);
    if (formData.destination) lines.push(`• Destinasi Rencana: ${formData.destination}`);
    if (formData.participantCount) lines.push(`• Jumlah Peserta: ${formData.participantCount} orang`);
    if (formData.travelDate) lines.push(`• Estimasi Tanggal: ${formData.travelDate}`);
    if (formData.experienceLevel) lines.push(`• Level Pengalaman: ${formData.experienceLevel}`);
    if (formData.notes) lines.push(`• Catatan/Pertanyaan: ${formData.notes}`);
  } else if (packageName) {
    lines.push(`Saya tertarik dengan paket petualangan:`);
    lines.push(`• Paket: ${packageName}`);
    if (location) lines.push(`• Lokasi: ${location}`);
    lines.push('');
    lines.push('Bisa informasikan ketersediaan jadwal, persyaratan fisik, dan detail biaya operasionalnya?');
  } else {
    lines.push('Saya ingin menanyakan rekomendasi petualangan, jadwal, dan persyaratan untuk tim/saya.');
  }

  lines.push('');
  lines.push(`[Referensi sumber: ${source.toUpperCase()}]`);

  return lines.join('\n');
}

/**
 * Menghasilkan link WhatsApp wa.me resmi jika nomor sudah dikonfigurasi
 */
export function getWhatsAppUrl(message: string): { url: string | null; isConfigured: boolean } {
  const configured = isWhatsAppConfigured();
  if (!configured) {
    return { url: null, isConfigured: false };
  }
  const cleanNumber = BRAND_CONFIG.WHATSAPP_NUMBER.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(message);
  return {
    url: `https://wa.me/${cleanNumber}?text=${encodedText}`,
    isConfigured: true,
  };
}
