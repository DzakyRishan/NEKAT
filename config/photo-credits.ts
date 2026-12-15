/**
 * Kredit foto lokasi dari Wikimedia Commons (folder public/images).
 * Lisensi CC BY / CC BY-SA mewajibkan pencantuman pembuat foto dan lisensinya,
 * jadi daftar ini ditampilkan di footer. Tambahkan baris baru tiap kali
 * memasang foto dari Commons.
 */
export interface PhotoCredit {
  /** Lokasi yang ditampilkan di foto */
  subject: string;
  author: string;
  license: string;
  licenseUrl: string;
  /** Halaman asli foto di Wikimedia Commons */
  sourceUrl: string;
}

const BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0/';
const BY_SA_3 = 'https://creativecommons.org/licenses/by-sa/3.0/';

export const PHOTO_CREDITS: PhotoCredit[] = [
  {
    subject: 'Kawah Ijen',
    author: 'CEphoto, Uwe Aranas',
    license: 'CC BY-SA 3.0',
    licenseUrl: BY_SA_3,
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Kawah-Ijen_Indonesia_Acidious-Lake-at_the-floor-of-the-crater-01.jpg',
  },
  {
    subject: 'Gunung Rinjani',
    author: 'Suryasriyama',
    license: 'CC BY-SA 4.0',
    licenseUrl: BY_SA_4,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gunung_Rinjani_dan_danau_Segara_Anak.jpg',
  },
  {
    subject: 'Bromo',
    author: 'Ake Widyastomo Putro',
    license: 'CC BY-SA 4.0',
    licenseUrl: BY_SA_4,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bromo_Jeep_Tour.jpg',
  },
  {
    subject: 'Arung jeram',
    author: 'Heri nugroho',
    license: 'CC BY-SA 4.0',
    licenseUrl: BY_SA_4,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fun_Rafting_Elo_River_Magelang.jpg',
  },
  {
    subject: 'Sungai Kalimantan',
    author: 'Hendrojkson',
    license: 'CC BY-SA 4.0',
    licenseUrl: BY_SA_4,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sungai_Utik.jpg',
  },
];
