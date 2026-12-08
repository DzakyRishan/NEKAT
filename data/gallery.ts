export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  aspect: 'wide' | 'tall' | 'square';
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Punggungan Vulkanik & Lautan Awan',
    location: 'Gunung Rinjani, Lombok',
    category: 'MOUNTAIN & TREKKING',
    imageUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Pendaki berdiri di atas punggungan bukit berlatar lautan awan dan puncak gunung',
    aspect: 'wide',
    caption: 'Momen hening di punggungan Plawangan sebelum dorongan summit attack dini hari.',
  },
  {
    id: 'gal-2',
    title: 'Manuver Jeram Arus Liar',
    location: 'Sungai Ayung, Gianyar, Bali',
    category: 'WATER ADVENTURE',
    imageUrl: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Perahu arung jeram menembus jeram berbatu di tengah lembah ngarai hijau',
    aspect: 'tall',
    caption: 'Sinkronisasi dayung saat menembus rintangan batu hidrolik di jeram kelas III.',
  },
  {
    id: 'gal-3',
    title: 'Melayang di Atas Lembah Hijau',
    location: 'Gunung Banyak, Batu, Jawa Timur',
    category: 'AIR ADVENTURE',
    imageUrl: 'https://images.unsplash.com/photo-1754157389865-cfc0ca70b33b?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Paralayang tandem melayang bebas di langit biru berawan',
    aspect: 'tall',
    caption: 'Merasakan hembusan termal udara segar di atas panorama pegunungan Jawa Timur.',
  },
  {
    id: 'gal-4',
    title: 'Lengkungan Ombak Samudra Hindia',
    location: 'Kepulauan Mentawai, Sumatera Barat',
    category: 'OCEAN ADVENTURE',
    imageUrl: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Peselancar meluncur di dalam dinding barel ombak air laut toska',
    aspect: 'wide',
    caption: 'Kecepatan dan presisi menaklukkan gelombang laut dangkal di salah satu spot ombak terbaik dunia.',
  },
  {
    id: 'gal-5',
    title: 'Dinding Karst Vertikal 125M',
    location: 'Tebing Citatah, Jawa Barat',
    category: 'ROCK & CLIMB',
    imageUrl: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Pemanjat tebing di dinding vertikal batu kapur karst alami',
    aspect: 'tall',
    caption: 'Uji kekuatan cengkeraman jari dan fokus mental di atas ketinggian tebing karst purba.',
  },
  {
    id: 'gal-6',
    title: 'Lautan Pasir & Debu Vulkanik 4x4',
    location: 'Kaldera Bromo Tengger, Jawa Timur',
    category: 'OFF-ROAD & EXPEDITION',
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Kendaraan 4x4 melintas di hamparan pasir vulkanik di pagi hari',
    aspect: 'wide',
    caption: 'Melibas lintasan berpasir hisap dan gundukan debu di kaki kawah aktif Bromo.',
  },
];
