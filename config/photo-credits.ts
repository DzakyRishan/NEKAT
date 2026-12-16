/**
 * Kredit foto lokasi dari Wikimedia Commons (folder public/images).
 * Lisensi CC BY / CC BY-SA mewajibkan pencantuman pembuat foto dan lisensinya,
 * jadi daftar ini ditampilkan di footer. Tambahkan baris baru tiap kali
 * memasang foto dari Commons.
 */
export interface PhotoCredit {
  /** Lokasi atau aktivitas yang ditampilkan di foto */
  subject: string;
  author: string;
  license: string;
  licenseUrl: string;
  /** Halaman asli foto di Wikimedia Commons */
  sourceUrl: string;
}

const BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0/';
const BY_SA_3 = 'https://creativecommons.org/licenses/by-sa/3.0/';
const BY_3 = 'https://creativecommons.org/licenses/by/3.0/';
const BY_2_5 = 'https://creativecommons.org/licenses/by/2.5/';
const BY_2 = 'https://creativecommons.org/licenses/by/2.0/';
const CC0 = 'https://creativecommons.org/publicdomain/zero/1.0/';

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
  {
    subject: 'Panjat tebing overhang',
    author: 'Chris',
    license: 'CC BY 2.0',
    licenseUrl: BY_2,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Climbing_a_roof.jpg',
  },
  {
    subject: 'Gunung Kerinci',
    author: 'Hendypernando',
    license: 'CC BY-SA 4.0',
    licenseUrl: BY_SA_4,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kerinci_Mountain.jpg',
  },
  {
    subject: 'Downhill MTB',
    author: 'Uli Zett',
    license: 'CC BY 3.0',
    licenseUrl: BY_3,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bike_I_(203077639).jpeg',
  },
  {
    subject: 'Bamboo Rafting Loksado',
    author: 'Toni Sitania',
    license: 'CC BY-SA 4.0',
    licenseUrl: BY_SA_4,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Festival_Rakit_Bambu_Loksado.jpg',
  },
  {
    subject: 'Susur gua karst',
    author: 'Rákász Mihály',
    license: 'Public domain',
    licenseUrl: CC0,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Barlangkutat%C3%A1s,_Vajdai_P%C3%A9ter.jpg',
  },
  {
    subject: 'Hutan hujan Borneo',
    author: 'Dukeabruzzi',
    license: 'CC BY-SA 4.0',
    licenseUrl: BY_SA_4,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Borneo_rainforest.jpg',
  },
  {
    subject: 'Paralayang',
    author: 'שלמה רודד',
    license: 'CC BY 2.5',
    licenseUrl: BY_2_5,
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:103211_gliders_go_gliding_from_jan's_house_PikiWiki_Israel.jpg",
  },
  {
    subject: 'Panjat tebing karst',
    author: 'Mænsard vokser',
    license: 'CC BY-SA 4.0',
    licenseUrl: BY_SA_4,
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Guy_rock_climbing_on_the_limestone_cliff_Falesia_del_Picuz_in_Sangiano,_Varese,_Italy_-_2018-05-06.jpg',
  },
  {
    subject: 'Selam dinding karang',
    author: 'Fakhrizal Setiawan',
    license: 'CC BY-SA 4.0',
    licenseUrl: BY_SA_4,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Raja_Ampat_fun_dive.jpg',
  },
  {
    subject: 'Pegunungan Carstensz Papua',
    author: 'Richarderari',
    license: 'CC BY-SA 3.0',
    licenseUrl: BY_SA_3,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cartens_peaks_in_West_Papua.jpg',
  },
  {
    subject: 'Lembah Baliem Papua',
    author: 'Lasthib',
    license: 'CC BY-SA 4.0',
    licenseUrl: BY_SA_4,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:20170904_Papouasie_Baliem_valley_2.jpg',
  },
  {
    subject: 'Selam Raja Ampat',
    author: 'Fakhrizal Setiawan',
    license: 'CC BY-SA 4.0',
    licenseUrl: BY_SA_4,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:A_diver_in_Raja_Ampat_seascape.jpg',
  },
  {
    subject: 'Karst Rammang-Rammang Sulawesi',
    author: 'Hartoto',
    license: 'CC BY-SA 4.0',
    licenseUrl: BY_SA_4,
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Rammang-rammang.jpg',
  },
];
