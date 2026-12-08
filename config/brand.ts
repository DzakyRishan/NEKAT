/**
 * KONFIGURASI RESMI BRAND NEKAT
 * 
 * CATATAN UNTUK PEMILIK BISNIS:
 * Ganti nilai placeholder di bawah ini dengan informasi operasional resmi perusahaan NEKAT
 * sebelum situs dipublikasikan ke domain publik.
 */

export const BRAND_CONFIG = {
  name: 'NEKAT',
  legalName: 'NEKAT Outdoor Adventure Indonesia',
  tagline: 'Uji Nyali. Jelajahi Indonesia.',
  subTagline: 'Petualangan Autentik. Persiapan Matang. Pengalaman Tak Terlupakan.',
  promise: 'Pengalaman petualangan yang menantang, autentik, dan terorganisasi dengan perhatian serius terhadap keselamatan.',
  
  /**
   * NOMOR WHATSAPP RESMI NEKAT
   * Masukkan format internasional tanpa '+' atau spasi (contoh: '6281234567890').
   * Jika masih kosong atau bernilai placeholder ('', 'PLACEHOLDER', atau dimulai dengan '628000'),
   * sistem secara otomatis mengaktifkan mode fallback salin pesan dan dialog panduan konfigurasi.
   */
  WHATSAPP_NUMBER: '', // CONTOH PENGISIAN: '6281234567890' (Biarkan kosong jika belum siap)

  officialContact: {
    email: 'halo@nekatadventure.id', // Placeholder - konfirmasi saat peluncuran
    locationDisplay: 'Jakarta & Bali, Indonesia',
    operationalHours: 'Senin - Minggu: 08.00 - 20.00 WIB',
  },

  socialMedia: {
    instagram: {
      handle: '@nekat.adventure',
      url: 'https://instagram.com/nekat.adventure', // Placeholder akun promosi
      isConfigured: false,
    },
    youtube: {
      handle: 'NEKAT Indonesia Outdoor',
      url: 'https://youtube.com',
      isConfigured: false,
    },
    tiktok: {
      handle: '@nekat.id',
      url: 'https://tiktok.com',
      isConfigured: false,
    },
  },

  announcement: {
    enabled: true,
    badge: 'INFO PERJALANAN',
    text: 'Jadwal & kuota petualangan musim pendakian dan arus deras 2026/2027 dibuka untuk konsultasi.',
    ctaText: 'TANYA JADWAL',
    ctaTarget: '#kontak',
  },

  navLinks: [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Petualangan', href: '#petualangan' },
    { label: 'Paket', href: '#paket' },
    { label: 'Destinasi', href: '#destinasi' },
    { label: 'Keunggulan', href: '#keunggulan' },
    { label: 'Keselamatan', href: '#keselamatan' },
    { label: 'FAQ', href: '#faq' },
  ],
};

/**
 * Validasi apakah nomor WhatsApp resmi telah dikonfigurasi nyata oleh bisnis
 */
export function isWhatsAppConfigured(): boolean {
  const num = BRAND_CONFIG.WHATSAPP_NUMBER.trim();
  if (!num) return false;
  if (num.includes('PLACEHOLDER') || num.startsWith('628000') || num === '6280000000000') return false;
  // Memeriksa panjang nomor standar Indonesia (10 - 15 digit angka)
  return /^[0-9]{10,15}$/.test(num);
}
