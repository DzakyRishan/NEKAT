-- =====================================================================
-- Migrasi 004: tambah kolom booking_count (popularitas pemesan) +
--              12 paket baru di Sumatera, Bali, Kalimantan, Sulawesi,
--              dan Maluku & Papua dengan foto asli per aktivitas.
-- Aman dijalankan ulang (idempotent).
-- =====================================================================

BEGIN;

ALTER TABLE packages
  ADD COLUMN IF NOT EXISTS booking_count INTEGER NOT NULL DEFAULT 45
    CHECK (booking_count >= 0);

-- Set jumlah pemesan (dummy social proof) & paket terpopuler pada 8 paket awal
UPDATE packages SET booking_count = 214, featured = TRUE,  sort_order = 1  WHERE id = 'rinjani-expedition';
UPDATE packages SET booking_count = 196, featured = TRUE,  sort_order = 2  WHERE id = 'ayung-whitewater';
UPDATE packages SET booking_count = 183, featured = TRUE,  sort_order = 3  WHERE id = 'bromo-offroad-expedition';
UPDATE packages SET booking_count = 171, featured = TRUE,  sort_order = 4  WHERE id = 'ijen-crater-trek';
UPDATE packages SET booking_count = 147, featured = TRUE,  sort_order = 6  WHERE id = 'batu-paragliding';
UPDATE packages SET booking_count = 134, featured = FALSE, sort_order = 7  WHERE id = 'mentawai-surf';
UPDATE packages SET booking_count = 118, featured = FALSE, sort_order = 9  WHERE id = 'citarik-whitewater';
UPDATE packages SET booking_count = 105, featured = FALSE, sort_order = 11 WHERE id = 'citatah-climbing';

-- Tambah 12 paket baru agar seluruh aktivitas di tiap wilayah tersedia lengkap
INSERT INTO packages (
  id, slug, name, location, region, activity_category, difficulty, duration,
  price_from, price_note, short_description, long_description, highlights,
  fitness_requirement, included_items, excluded_items, preparation, safety_notes,
  operational_notice, image_url, image_alt, featured, booking_count, sort_order
) VALUES
  (
    'raja-ampat-diving',
    'deep-sea-exploration-raja-ampat',
    'Deep Sea Exploration Raja Ampat',
    'Kepulauan Raja Ampat, Papua Barat Daya',
    'Maluku & Papua',
    'ocean',
    'MENANTANG',
    'Estimasi 4 Hari 3 Malam (8x Dive)',
    NULL,
    'Harga dan jadwal: konfirmasi dengan tim NEKAT',
    'Menyelami arus selat kaya nutrisi di jantung segitiga terumbu karang dunia bersama pari manta, hiu karang, dan kipas laut raksasa.',
    'Selat Dampier dan kepulauan karst Wayag-Misool menyimpan biodiversitas bawah laut tertinggi di bumi. Penyelaman drift dive mengikuti arus pasang menuntut kendali buoyancy presisi di antara dinding karang warna-warni yang masih sangat alami.',
    ARRAY[
      'Drift diving di Selat Dampier dan cleaning station pari manta oseanik',
      'Eksplorasi dinding karang lunak (soft coral) dan kipas gorgonian raksasa',
      'Kunjungan gugusan bukit karst laguna toska Piaynemo atau Kabui',
      'Pendampingan dive master lokal Papua berlisensi internasional'
    ],
    'Sedang ke Tinggi — Wajib memiliki sertifikasi selam minimal Open Water / Advanced Open Water dan nyaman menyelam di arus sedang-kuat.',
    ARRAY[
      'Tabung selam 12L, pemberat (weight belt), dan speedboat dive boat harian',
      'Dive guide lokal berpengalaman arus Raja Ampat (rasio maks. 4 penyelam : 1 guide)',
      'Koordinasi kartu PIN Konservasi Kawasan Perairan Raja Ampat',
      'Akomodasi dive lodge tepi pantai dan konsumsi penuh selama di pulau'
    ],
    ARRAY[
      'Tiket penerbangan menuju Sorong dan kapal cepat Sorong - Waisai PP',
      'Sewa dive computer, BCD, regulator, dan wetsuit pribadi jika belum membawa',
      'Asuransi selam spesifik hiperbarik (DAN / setara — sangat disarankan)'
    ],
    ARRAY[
      'Memastikan logbook selam aktif dalam 6 bulan terakhir atau ikut refresher dive',
      'Tidak terbang dengan pesawat minimal 18-24 jam setelah penyelaman terakhir',
      'Membawa reef hook dan surface marker buoy (SMB) pribadi'
    ],
    ARRAY[
      'Arus bawah permukaan di selat Raja Ampat dapat berubah cepat (down-current); patuhi batas kedalaman dan sinyal dive master.',
      'Dilarang keras menyentuh karang atau mengejar satwa laut dilindungi.'
    ],
    'Titik penyelaman harian ditentukan oleh tabel pasang surut dan kondisi gelombang laut.',
    '/images/diving-raja-ampat.jpg',
    'Penyelam scuba melayang di samping kipas karang merah dan gerombolan ikan tropis Raja Ampat',
    TRUE,
    158,
    5
  ),
  (
    'loksado-bamboo-rafting',
    'bamboo-rafting-sungai-loksado',
    'Bamboo Rafting Sungai Loksado',
    'Loksado, Hulu Sungai Selatan, Kalimantan Selatan',
    'Kalimantan',
    'water',
    'MENENGAH',
    'Estimasi 1 Hari (2.5 - 3 Jam Pengarungan)',
    NULL,
    'Harga dan jadwal: konfirmasi dengan tim NEKAT',
    'Menyusuri jeram berbatu Sungai Amandit di atas rakit bambu tradisional (lanting) yang dikemudikan joki bambu suku Dayak Meratus.',
    'Berbeda dari perahu karet modern, bamboo rafting Loksado mengandalkan kelenturan belasan batang bambu petung yang dirakit tradisional untuk menembus jeram berbatu Sungai Amandit di bawah kanopi hutan hujan Pegunungan Meratus.',
    ARRAY[
      'Sensasi meluncur di atas jeram berbatu dengan rakit bambu tradisional lanting',
      'Dikemudikan langsung oleh joki rakit lokal Loksado yang mahir membaca arus sungai',
      'Pemandangan hutan tropis Meratus, jembatan gantung, dan kehidupan tepi sungai',
      'Singgah di kawasan air terjun Haratai di kaki Pegunungan Meratus'
    ],
    'Ringan ke Sedang — Mampu menjaga keseimbangan duduk/berdiri di atas rakit bambu dan nyaman terkena cipratan arus sungai.',
    ARRAY[
      '1 unit rakit bambu tradisional (kapasitas 2-3 peserta) beserta joki lokal berpengalaman',
      'Jaket pelampung keselamatan (life jacket) selama pengarungan',
      'Transportasi lokal penjemputan dari titik finish kembali ke titik awal Loksado',
      'Konsumsi makan siang khas Banjar setelah selesai pengarungan'
    ],
    ARRAY[
      'Transportasi darat Banjarmasin / Bandara Syamsudin Noor menuju Loksado PP',
      'Dry bag pribadi untuk ponsel dan kamera',
      'Penginapan resort/homestay di kawasan Loksado (opsional)'
    ],
    ARRAY[
      'Mengenakan pakaian cepat kering dan sandal gunung bertali anti-selip',
      'Menyimpan seluruh perangkat elektronik di dalam kantong kedap air berlapis',
      'Membawa pakaian ganti lengkap dan handuk'
    ],
    ARRAY[
      'Wajib mengenakan life jacket terkunci selama berada di atas rakit bambu.',
      'Pengarungan ditunda apabila terjadi hujan lebat di hulu Pegunungan Meratus yang memicu kenaikan debit air mendadak.'
    ],
    'Ketersediaan rakit bambu dikoordinasikan bersama komunitas joki lanting lokal Loksado.',
    '/images/bamboo-rafting-loksado.jpg',
    'Peserta dengan pelampung mengarungi sungai menggunakan rakit bambu tradisional Loksado Kalimantan Selatan',
    FALSE,
    126,
    8
  ),
  (
    'bunaken-wall-diving',
    'wall-diving-bunaken-wakatobi',
    'Wall Diving Bunaken & Wakatobi',
    'Taman Nasional Bunaken & Wakatobi, Sulawesi',
    'Sulawesi',
    'ocean',
    'MENANTANG',
    'Estimasi 4 Hari 3 Malam',
    NULL,
    'Harga dan jadwal: konfirmasi dengan tim NEKAT',
    'Menyelami tebing karang vertikal bawah laut (drop-off wall) sedalam ratusan meter dengan visibilitas kristal di perairan Sulawesi.',
    'Perairan Sulawesi terkenal dengan formasi dinding karang vertikal raksasa yang langsung jatuh ke jurang laut dalam. Penyelam melayang di tepi tebing bawah laut yang dipenuhi sponge raksasa, penyu hijau, dan ribuan ikan karang pelagis.',
    ARRAY[
      'Penyelaman wall diving di tebing vertikal Lekuan, Fukui, atau Roma Reef',
      'Visibilitas air laut jernih hingga 25-35 meter dengan populasi penyu hijau melimpah',
      'Eksplorasi keanekaragaman makro dan terumbu karang keras kelas dunia',
      'Briefing ekologi laut dan teknik buoyancy dinding vertikal oleh dive guide senior'
    ],
    'Sedang — Wajib memiliki lisensi selam minimal Open Water Diver dengan kontrol daya apung (neutral buoyancy) yang baik agar tidak merusak dinding karang.',
    ARRAY[
      'Kapal selam harian, tabung udara, pemberat, dan dive master bersertifikat',
      'Tiket masuk kawasan konservasi Taman Nasional laut setempat',
      'Penginapan dive resort dan makan pagi-siang selama hari penyelaman',
      'Air mineral, buah segar, dan handuk di atas kapal selam'
    ],
    ARRAY[
      'Tiket pesawat menuju Manado atau Wakatobi PP',
      'Penyewaan full gear scuba pribadi (BCD, regulator, dive computer, fins)',
      'Penyelaman malam (night dive) opsional di luar jadwal utama'
    ],
    ARRAY[
      'Membawa kartu sertifikasi selam fisik/digital dan riwayat logbook',
      'Menjaga kebugaran telinga/sinus untuk ekualisasi tekanan yang lancar',
      'Menggunakan tabir surya ramah terumbu karang (reef-safe sunscreen)'
    ],
    ARRAY[
      'Di tebing drop-off vertikal, penyelam mudah turun terlalu dalam tanpa sadar; pantau kedalaman pada dive computer setiap saat.',
      'Patuhi waktu tanpa terbang (no-fly time) minimal 18 jam pasca-penyelaman.'
    ],
    'Rute fokus antara sektor Bunaken (Sulawesi Utara) atau Wakatobi (Sulawesi Tenggara) dipilih saat konsultasi.',
    '/images/wall-diving-bunaken.jpg',
    'Penyelam scuba melayang di tepi dinding terumbu karang penuh gerombolan ikan merah di perairan Sulawesi',
    FALSE,
    112,
    10
  ),
  (
    'batur-downhill-mtb',
    'downhill-lereng-batur',
    'Downhill Lereng Batur',
    'Kintamani, Bangli, Bali',
    'Bali & Nusa Tenggara',
    'offroad',
    'MENENGAH',
    'Estimasi 4 - 5 Jam (Lintasan 18-22 KM)',
    NULL,
    'Harga dan jadwal: konfirmasi dengan tim NEKAT',
    'Memacu sepeda gunung suspensi penuh menuruni single-track kerikil vulkanik, ladang lava hitam, dan punggungan kaldera Gunung Batur.',
    'Jalur downhill Kintamani memadukan kecepatan, teknik pengereman di atas pasir kerikil hitam hasil letusan Gunung Batur, serta turunan teknis melintasi hutan pinus dan pedesaan dataran tinggi Bali dengan latar Danau Batur.',
    ARRAY[
      'Single-track turunan teknis melintasi hamparan black lava Gunung Batur',
      'Panorama kaldera Batur, Danau Batur, dan siluet Gunung Abang dari ketinggian',
      'Unit sepeda gunung MTB full-suspension / trail dengan rem cakram hidrolik',
      'Mobil pengawal (sweeper car) dan mekanik pendamping sepanjang rute'
    ],
    'Sedang — Mahir bersepeda roda dua, memiliki kekuatan genggaman jari untuk pengereman panjang di turunan berbatu, dan keseimbangan tubuh aktif.',
    ARRAY[
      'Sepeda MTB trail / all-mountain terawat sesuai ukuran tinggi badan peserta',
      'Helm sepeda gunung, pelindung lutut-siku (knee & elbow pad), dan sarung tangan',
      'Guide MTB lokal Kintamani dan kendaraan evakuasi/pendukung',
      'Air mineral, isotonik, dan makan siang di tepi kaldera Kintamani'
    ],
    ARRAY[
      'Transportasi jemputan dari hotel area Bali Selatan menuju Kintamani (bisa ditambahkan)',
      'Sepatu sepeda flat-pedal / cleat pribadi',
      'Asuransi kecelakaan olahraga ekstrem mandiri'
    ],
    ARRAY[
      'Mengenakan sepatu kets bersol karet rata yang mencengkeram pedal dan pakaian olahraga',
      'Membawa kacamata olahraga (riding glasses) penahan kerikil dan debu vulkanik',
      'Melakukan pemanasan pergelangan tangan, bahu, dan lutut sebelum turun jalur'
    ],
    ARRAY[
      'Pasir dan kerikil vulkanik hitam sangat mudah membuat ban depan selip; gunakan teknik distribusi berat badan ke belakang dan rem bertahap.',
      'Wajib menjaga jarak aman antar-pesepeda di turunan sempit.'
    ],
    'Tingkat kecuraman rute dapat disesuaikan antara jalur scenic flow atau jalur teknikal black lava.',
    '/images/downhill-batur.jpg',
    'Dua pesepeda gunung downhill meluncur menuruni jalur tanah berdebu terjal lengkap dengan helm pelindung',
    FALSE,
    98,
    12
  ),
  (
    'kerinci-summit-expedition',
    'ekspedisi-puncak-kerinci',
    'Ekspedisi Puncak Kerinci 3.805 mdpl',
    'Kersik Tuo, Kayu Aro, Jambi & Sumatera Barat',
    'Sumatera',
    'mountain',
    'EKSTREM',
    'Estimasi 3 Hari 2 Malam',
    NULL,
    'Harga dan jadwal: konfirmasi dengan tim NEKAT',
    'Menaklukkan gunung berapi tertinggi di Indonesia (3.805 mdpl) menembus hutan hujan Taman Nasional Kerinci Seblat yang masih dihuni harimau Sumatera.',
    'Gunung Kerinci merupakan atap Sumatera sekaligus puncak gunung api tertinggi di Nusantara. Jalur Kersik Tuo menyajikan lorong akar hutan lumut yang rapat, parit tanah vulkanik curam di Shelter 2 ke Shelter 3, hingga tanjakan batuan lepas menuju bibir kawah aktif.',
    ARRAY[
      'Summit attack ke titik tertinggi gunung berapi Indonesia 3.805 mdpl',
      'Panorama Danau Gunung Tujuh, Samudra Hindia, dan hamparan kebun teh Kayu Aro',
      'Melintasi ekosistem hutan hujan tropis Taman Nasional Kerinci Seblat (Warisan Dunia UNESCO)',
      'Didampingi pemandu gunung lokal Kersik Tuo dan tim porter kelompok'
    ],
    'Sangat Tinggi — Wajib berpengalaman mendaki gunung >3.000 mdpl, ketahanan kardio prima untuk trek menanjak panjang 8-10 jam per hari.',
    ARRAY[
      'Simaksi resmi Taman Nasional Kerinci Seblat dan asuransi dasar tiket taman nasional',
      'Pemandu gunung lokal berlisensi serta porter logistik tenda & peralatan masak kelompok',
      'Tenda ekspedisi tahan badai (4-season/double layer), matras, dan konsumsi selama di gunung',
      'Homestay basecamp 1 malam di Kersik Tuo sebelum keberangkatan'
    ],
    ARRAY[
      'Transportasi Padang (Bandara Minangkabau) atau Jambi menuju Kersik Tuo PP',
      'Porter barang pribadi (dapat dipesan tambahan)',
      'Sleeping bag suhu ekstrem, sepatu trekking, headlamp, dan jas hujan pribadi'
    ],
    ARRAY[
      'Latihan lari/naik-turun tangga rutin minimal 4-6 minggu sebelum ekspedisi',
      'Membawa gaiter pelindung sepatu dari kerikil pasir puncak dan jas hujan ponco/setelan',
      'Surat keterangan sehat dokter terbaru wajib dibawa saat registrasi pos R10'
    ],
    ARRAY[
      'Kawasan hutan bawah merupakan koridor satwa liar; peserta dilarang memisahkan diri dari rombongan terutama menjelang senja.',
      'Bibir kawah puncak memiliki tebing curam dan gas belerang; turun segera sebelum kabut siang menutup pandangan.'
    ],
    'Jadwal pendakian mengikuti rekomendasi radius aman kawah dari PVMBG dan Balai Besar TNKS.',
    '/images/gunung-kerinci.jpg',
    'Puncak kerucut Gunung Kerinci menjulang tinggi menembus hamparan awan putih di bawah langit biru cerah',
    FALSE,
    91,
    13
  ),
  (
    'harau-rock-climbing',
    'panjat-tebing-lembah-harau',
    'Panjat Tebing Lembah Harau',
    'Lembah Harau, Lima Puluh Kota, Sumatera Barat',
    'Sumatera',
    'rock',
    'MENANTANG',
    'Estimasi 2 Hari 1 Malam',
    NULL,
    'Harga dan jadwal: konfirmasi dengan tim NEKAT',
    'Memanjat dinding tebing batu pasir konglomerat vertikal setinggi 100-300 meter yang mengapit lembah hijau dan air terjun Sumatera Barat.',
    'Lembah Harau dijuluki Yosemite-nya Indonesia berkat dinding tebing berwarna kemerahan yang menjulang tegak lurus ratusan meter dari dasar lembah. Tersedia puluhan jalur sport climbing dan trad multi-pitch dengan variasi crack serta overhang menantang.',
    ARRAY[
      'Rute sport climbing di sektor Echo Wall dan tebing batu pasir Lembah Harau',
      'Akustik gema tebing raksasa dengan pemandangan air terjun Sarasah Bunta',
      'Pendampingan belayer dan pemanjat lokal FPTI Sumatera Barat',
      'Menginap di homestay kayu tradisional tepat di bawah kaki dinding tebing'
    ],
    'Sedang ke Tinggi — Memiliki kekuatan genggaman tangan, fleksibilitas kaki, daya tahan otot lengan, serta fokus penuh di ketinggian vertikal.',
    ARRAY[
      'Peralatan panjat bersertifikasi UIAA (tali dinamis 60-70m, quickdraw, harness, helm, grigri)',
      'Instruktur panjat tebing dan belayer pendamping bersertifikat',
      'Izin pemanjatan kawasan konservasi Lembah Harau dan homestay 1 malam',
      'Sesi latihan teknik belaying, rappelling, dan pembacaan jalur (route reading)'
    ],
    ARRAY[
      'Transportasi dari Bandara Minangkabau Padang / Bukittinggi ke Lembah Harau PP',
      'Sepatu panjat (climbing shoes) ukuran pribadi dan chalk bag',
      'Konsumsi di luar paket sarapan homestay'
    ],
    ARRAY[
      'Membawa sepatu panjat yang pas di kaki dan plester jari (finger tape)',
      'Memotong pendek kuku tangan dan kaki serta melakukan peregangan tendon jari',
      'Membawa pakaian olahraga ringan dan lotion anti-serangga'
    ],
    ARRAY[
      'Wajib mengenakan helm panjat selama berada di dasar maupun dinding tebing untuk mengantisipasi kerikil lepas.',
      'Seluruh sesi pemanjatan dihentikan saat hujan turun karena batuan pasir menyerap air dan menjadi rapuh.'
    ],
    'Pemilihan grade jalur (5.8 hingga 5.12+) disesuaikan dengan kemampuan teknis peserta.',
    '/images/tebing-lembah-harau.jpg',
    'Pemanjat tebing menaklukkan atap tebing batu overhang curam menggunakan tali pengaman dan quickdraw',
    FALSE,
    84,
    14
  ),
  (
    'matantimali-paragliding',
    'paralayang-bukit-matantimali-palu',
    'Paralayang Bukit Matantimali Palu',
    'Bukit Matantimali, Sigi, Sulawesi Tengah',
    'Sulawesi',
    'air',
    'MENENGAH',
    'Estimasi 20 - 35 Menit Terbang',
    NULL,
    'Harga dan jadwal: konfirmasi dengan tim NEKAT',
    'Terbang tandem di salah satu situs paralayang terbaik Asia dengan angin termal stabil dan panorama spektakuler Teluk Palu dari ketinggian 1.000 mdpl.',
    'Bukit Matantimali di Kabupaten Sigi dikenal para pilot internasional karena kolom udara termalnya yang konsisten sepanjang tahun. Dari landasan rumput lereng pegunungan, peserta melayang menyaksikan perpaduan lembah Palu, garis pantai teluk biru, dan barisan pegunungan Sulawesi Tengah.',
    ARRAY[
      'Lepas landas dari Bukit Matantimali yang diakui sebagai spot cross-country kelas dunia',
      'Pemandangan udara kontras antara pegunungan hijau Sigi, Kota Palu, dan Teluk Palu',
      'Terbang tandem didampingi pilot berlisensi resmi FASI Sulawesi Tengah',
      'Durasi melayang lebih panjang berkat dukungan angin termal lembah yang kuat'
    ],
    'Dasar hingga Sedang — Berat badan peserta 35 - 90 kg, mampu berlari kecil beberapa langkah saat lepas landas, bebas penyakit jantung/epilepsi.',
    ARRAY[
      'Penerbangan tandem bersama pilot paralayang tandem berlisensi FASI',
      'Parasut tandem, harness pelindung punggung, parasut cadangan, dan helm terbang',
      'Kendaraan penjemput 4x4/shuttle dari zona pendaratan menuju puncak take-off Matantimali',
      'Dokumentasi dasar in-flight menggunakan action camera monopod'
    ],
    ARRAY[
      'Tiket penerbangan ke Bandara Mutiara SIS Al-Jufri Palu',
      'Transportasi dari pusat Kota Palu ke kaki jalur Matantimali (bisa dikonsultasikan)',
      'Akomodasi dan konsumsi pribadi'
    ],
    ARRAY[
      'Mengenakan sepatu tertutup bertali, celana panjang, dan jaket windbreaker',
      'Mengikat rambut panjang dan tidak membawa barang lepas di saku terbuka',
      'Makan secukupnya dan tidur cukup agar tidak mabuk udara (motion sickness) saat termal naik'
    ],
    ARRAY[
      'Keputusan jadi atau ditundanya lepas landas sepenuhnya berada di tangan pilot utama berdasarkan kecepatan angin aktual.',
      'Ikuti aba-aba berlari saat take-off dan mengangkat kaki saat pendaratan.'
    ],
    'Slot terbang pagi dan sore dikonfirmasi sehari sebelumnya mengikuti prakiraan angin BMKG Palu.',
    '/images/paralayang-matantimali.jpg',
    'Parasut paralayang kuning melayang tinggi di atas hamparan lembah luas dan perbukitan',
    FALSE,
    79,
    15
  ),
  (
    'baliem-valley-trek',
    'trek-lembah-baliem',
    'Trek Lembah Baliem',
    'Wamena, Jayawijaya, Papua Pegunungan',
    'Maluku & Papua',
    'mountain',
    'MENANTANG',
    'Estimasi 4 Hari 3 Malam',
    NULL,
    'Harga dan jadwal: konfirmasi dengan tim NEKAT',
    'Menjelajahi jalur jalan kaki pedalaman Papua melintasi ngarai Sungai Baliem, jembatan gantung rotan, dan perkampungan tradisional Honai.',
    'Lembah Baliem berada di ketinggian 1.600-2.200 mdpl dikelilingi pegunungan Jayawijaya yang megah. Trekking lintas kampung dari Kurima, Sogokmo, hingga Kilise menawarkan tanjakan tebing batu kapur terjal, aliran sungai deras di dasar ngarai, dan interaksi budaya asli suku Dani.',
    ARRAY[
      'Jalur trekking ngarai Sungai Baliem melewati jembatan gantung kayu di atas arus deras',
      'Menginap di rumah tradisional Honai atau guesthouse desa pegunungan Kilise/Syokosimo',
      'Lanskap kebun ubi lereng curam berpagar batu dan hutan lumut pegunungan tengah Papua',
      'Dipandu langsung oleh guide lokal Wamena dan porter masyarakat Lembah Baliem'
    ],
    'Sedang ke Tinggi — Sanggup berjalan kaki 5-7 jam per hari di jalur tanah licin, batuan tebing curam, dan udara malam pegunungan yang dingin.',
    ARRAY[
      'Pengurusan Surat Jalan Kepolisian Wamena dan izin kunjung kampung adat setempat',
      'Pemandu trekking lokal berbahasa Indonesia & daerah, juru masak ekspedisi, dan porter logistik',
      'Akomodasi rumah kampung lokal selama jalur trek dan konsumsi penuh bahan segar lokal',
      'Transportasi 4WD Wamena menuju titik awal trek (Sogokmo/Kurima) PP'
    ],
    ARRAY[
      'Tiket penerbangan menuju Jayapura dan penerbangan lanjutan Jayapura - Wamena PP',
      'Hotel di kota Wamena sebelum dan sesudah program trekking',
      'Sleeping bag hangat, sepatu hiking waterproof, dan obat-obatan pribadi'
    ],
    ARRAY[
      'Membawa sepatu trekking anti-selip yang tahan lumpur serta trekking pole ganda',
      'Menghormati adat lokal (selalu meminta izin sebelum memotret warga atau area sakral)',
      'Membawa uang tunai pecahan kecil secukupnya karena tidak ada sinyal/ATM di jalur ngarai'
    ],
    ARRAY[
      'Jalur tebing batu di atas Ngarai Baliem menjadi sangat licin setelah hujan sore; mulai berjalan pagi hari.',
      'Selalu ikuti arahan pemandu lokal terkait etika adat dan batas wilayah kampung.'
    ],
    'Jadwal keberangkatan menyesuaikan ketersediaan penerbangan kargo/penumpang Jayapura-Wamena.',
    '/images/lembah-baliem.jpg',
    'Jalur setapak berbatu menyusuri sungai jernih berarus deras di lereng hijau pegunungan Lembah Baliem Papua',
    FALSE,
    73,
    16
  ),
  (
    'maros-karst-climbing',
    'rock-climbing-karst-maros',
    'Rock Climbing Karst Maros',
    'Kawasan Karst Maros-Pangkep, Sulawesi Selatan',
    'Sulawesi',
    'rock',
    'MENANTANG',
    'Estimasi 2 Hari 1 Malam',
    NULL,
    'Harga dan jadwal: konfirmasi dengan tim NEKAT',
    'Memanjat menara batu gamping raksasa di UNESCO Global Geopark Maros-Pangkep, gugusan karst menara terbesar kedua di dunia.',
    'Bentang karst Rammang-Rammang dan Leang-Leang menyuguhkan ratusan menara tebing gamping vertikal bertekstur tajam dengan tufa dan pocket alami. Selain pemanjatan dinding batu, peserta menyusuri sungai celah tebing dan mulut gua prasejarah.',
    ARRAY[
      'Pemanjatan tebing karst alami di sektor tebing gamping Maros-Pangkep',
      'Eksplorasi lorong sungai dan lembah tersembunyi Kampung Berua Rammang-Rammang',
      'Pendampingan pemanjat tebing lokal Sulawesi Selatan lengkap dengan sistem pengaman',
      'Pemandangan sawah dan hutan nipah dari ketinggian dinding menara karst'
    ],
    'Sedang ke Tinggi — Kekuatan tubuh bagian atas dan ketahanan kulit jari menghadapi tekstur batuan kapur karst yang tajam.',
    ARRAY[
      'Set lengkap peralatan panjat tebing (dynamic rope, harness, helm, belay device, runners)',
      'Instruktur & belayer lokal berpengalaman kawasan karst Maros',
      'Perahu kayu tradisional menyusuri Sungai Pute menuju lembah karst Rammang-Rammang',
      'Izin kegiatan kawasan Geopark Maros-Pangkep'
    ],
    ARRAY[
      'Tiket penerbangan ke Bandara Sultan Hasanuddin Makassar',
      'Sepatu panjat tebing pribadi, chalk bag, dan finger tape',
      'Penginapan di Makassar atau eco-lodge Rammang-Rammang (opsional)'
    ],
    ARRAY[
      'Mengenakan celana panjang elastis yang melindungi lutut dari goresan batu kapur tajam',
      'Membawa topi, tabir surya, dan air minum cukup karena pantulan panas dinding kapur cukup terik',
      'Membawa sepatu panjat dan plester pelindung jari'
    ],
    ARRAY[
      'Batuan karst memiliki tepian tajam (sharp limestone edges); periksa kondisi tali dari gesekan setiap pergantian pitch.',
      'Dilarang memanjat atau menyentuh dinding gua yang memiliki lukisan cadas prasejarah yang dilindungi.'
    ],
    'Lokasi tebing spesifik dipilih menyesuaikan musim angin dan tingkat kemampuan peserta.',
    '/images/rock-climbing-maros.jpg',
    'Pemanjat tebing mengenakan helm memanjat dinding batu kapur karst putih vertikal yang tinggi',
    FALSE,
    67,
    17
  ),
  (
    'meratus-jungle-expedition',
    'jungle-expedition-meratus',
    'Jungle Expedition Meratus',
    'Pegunungan Meratus, Kalimantan Selatan',
    'Kalimantan',
    'mountain',
    'MENANTANG',
    'Estimasi 4 Hari 3 Malam',
    NULL,
    'Harga dan jadwal: konfirmasi dengan tim NEKAT',
    'Menembus belantara hutan hujan tropis Pegunungan Meratus menuju Puncak Halau-Halau (1.901 mdpl) melewati pohon raksasa dan sungai pedalaman.',
    'Pegunungan Meratus adalah benteng hutan hujan primer Kalimantan Selatan yang tidak memiliki gunung berapi, melainkan jajaran punggungan hutan lembap berlumut tebal, penyeberangan sungai jernih berkali-kali, serta keanekaragaman anggrek hutan dan burung rangkong.',
    ARRAY[
      'Ekspedisi hutan hujan tropis primer menuju puncak tertinggi Kalsel, Gunung Besar / Halau-Halau',
      'Menyeberangi sungai-sungai hutan jernih dan berkemah di bawah kanopi pohon meranti raksasa',
      'Mengenal kearifan penjaga hutan masyarakat adat Dayak Meratus di desa kaki gunung',
      'Dipandu ranger lokal Desa Hinas Kiri / Kiyu beserta tim logistik hutan'
    ],
    'Tinggi — Tahan berjalan di jalur tanah akar basah, menyeberangi aliran sungai, kelembapan hutan tinggi, serta siap menghadapi pacet hutan hujan.',
    ARRAY[
      'Registrasi pos pendakian lokal dan izin masuk kawasan adat Pegunungan Meratus',
      'Pemandu hutan lokal Meratus dan porter perlengkapan kelompok',
      'Tenda/flysheet bivak hutan, hammock cadangan, alat masak, dan logistik makanan hangat',
      'Transportasi lokal dari Barabai/Kandangan menuju desa titik awal pendakian PP'
    ],
    ARRAY[
      'Tiket penerbangan menuju Banjarmasin dan travel darat ke Hulu Sungai Tengah PP',
      'Kaus kaki anti-pacet (leech socks), sepatu jungle trek, dan sleeping bag pribadi',
      'Porter barang personal peserta'
    ],
    ARRAY[
      'Wajib menyiapkan kaus kaki panjang anti-pacet dan sepatu trekking dengan drainase/grip lumpur baik',
      'Membungkus seluruh pakaian di dalam dry bag anti-air di dalam carrier',
      'Membawa lotion anti-nyamuk/serangga hutan dan P3K pribadi'
    ],
    ARRAY[
      'Jalur hutan hujan memiliki banyak percabangan samar dan tertutup vegetasi rapat; peserta wajib berjalan dalam formasi rapat bersama guide.',
      'Waspadai kenaikan arus sungai saat hujan deras saat melakukan river crossing.'
    ],
    'Ekspedisi direkomendasikan pada bulan dengan curah hujan lebih rendah (Mei - Oktober).',
    '/images/jungle-meratus.jpg',
    'Kanopi hutan hujan tropis Kalimantan yang berkabut tipis dengan pakis pohon raksasa dan pepohonan rapat',
    FALSE,
    62,
    18
  ),
  (
    'sangkulirang-karst-trek',
    'trekking-karst-sangkulirang',
    'Trekking Karst Sangkulirang',
    'Sangkulirang-Mangkalihat, Kutai Timur, Kalimantan Timur',
    'Kalimantan',
    'rock',
    'MENANTANG',
    'Estimasi 4 Hari 3 Malam',
    NULL,
    'Harga dan jadwal: konfirmasi dengan tim NEKAT',
    'Menjelajahi labirin perbukitan karst purba, mulut gua raksasa di tengah rimba Kalimantan Timur, dan sungai bawah tanah biru jernih.',
    'Bentang Karst Sangkulirang-Mangkalihat membentang seluas ratusan ribu hektare di pedalaman Kalimantan Timur. Ekspedisi ini menggabungkan jungle trekking menembus hutan kapur, susur gua (caving) vertikal-horizontal yang megah, dan mata air karst sebening kaca.',
    ARRAY[
      'Trekking menembus koridor tebing kapur dan mulut gua raksasa kawasan Sangkulirang',
      'Susur ruang gua berornamen stalaktit-stalagmit purba dengan perlengkapan caving lengkap',
      'Menyegarkan diri di mata air dan sungai karst biru kehijauan di kaki tebing',
      'Didampingi speleolog / pemandu susur gua dan masyarakat penjaga karst lokal'
    ],
    'Tinggi — Nyaman berada di ruang gua gelap/sempit (tidak klaustrofobia), sanggup merangkak/memanjat batuan kapur lembap dan trekking hutan 4-6 jam.',
    ARRAY[
      'Helm caving, headlamp utama & cadangan, serta perlengkapan single rope technique (SRT) bila diperlukan',
      'Pemandu susur gua berpengalaman kawasan karst Kalimantan Timur',
      'Perizinan akses desa & kawasan konservasi karst setempat',
      'Tenda kemah, konsumsi lapangan, dan transportasi 4x4 lokal dari Sangatta/Berau ke titik trek'
    ],
    ARRAY[
      'Tiket penerbangan menuju Balikpapan/Samarinda atau Berau PP',
      'Coverall/pakaian susur gua tahan lumpur, sarung tangan kerja, dan sepatu boot karet/trekking',
      'Asuransi perjalanan ekspedisi mandiri'
    ],
    ARRAY[
      'Membawa minimal 2 sumber cahaya (headlamp tahan air) beserta baterai cadangan',
      'Menggunakan sarung tangan pelindung dan pelindung lutut saat menyusuri lorong berbatu',
      'Menjaga kondisi fisik prima dan bebas dari gangguan pernapasan berat'
    ],
    ARRAY[
      'Gua karst yang memiliki aliran sungai bawah tanah tidak boleh dimasuki saat curah hujan tinggi di hulu karena risiko banjir gua.',
      'Kawasan gua prasejarah dengan gambar tangan purba hanya boleh diamati dari batas aman tanpa sentuhan.'
    ],
    'Rute gua dibatasi untuk kelompok kecil (4-8 orang) demi keselamatan dan kelestarian ekosistem karst.',
    '/images/karst-sangkulirang.jpg',
    'Penjelajah gua mengenakan helm kuning dengan headlamp saat menuruni celah batu kapur karst sempit',
    FALSE,
    54,
    19
  ),
  (
    'carstensz-pyramid-expedition',
    'ekspedisi-carstensz-pyramid',
    'Ekspedisi Carstensz Pyramid 4.884 mdpl',
    'Pegunungan Sudirman (Lorentz), Papua Tengah',
    'Maluku & Papua',
    'mountain',
    'EKSTREM',
    'Estimasi 11 - 14 Hari Ekspedisi Penuh',
    NULL,
    'Harga dan jadwal: konfirmasi khusus tim ekspedisi NEKAT',
    'Ekspedisi alpinisme tertinggi di Indonesia dan Oseania (Seven Summits dunia) meniti tebing batu gamping tajam dan jembatan tali Tyrolean di ketinggian 4.884 mdpl.',
    'Carstensz Pyramid (Puncak Jaya) adalah puncak teknis paling prestisius di kawasan Australasia. Berbeda dari gunung vulkanik biasa, summit attack Carstensz menuntut keahlian jumaring pada fixed rope vertikal, rappelling di tengah cuaca salju/hujan es khatulistiwa, dan aklimatisasi tinggi di Basecamp Lembah Danau-Danau.',
    ARRAY[
      'Salah satu dari 7 puncak tertinggi benua dunia (World Seven Summits — 4.884 mdpl)',
      'Pemanjatan teknis dinding gamping tajam menggunakan ascender/jumar dan lintasan Tyrolean traverse',
      'Pemandangan langka sisa gletser salju abadi khatulistiwa Papua dari punggungan puncak',
      'Manajemen ekspedisi penuh bersama mountain guide bersertifikasi tinggi dan komunikasi satelit'
    ],
    'Ekstrem (Level Ekspedisi Alpin) — Wajib memiliki rekam jejak pendakian >4.000 mdpl, menguasai teknik dasar ascending-rappelling tali tetap, dan lulus medical check-up ketat.',
    ARRAY[
      'Koordinasi perizinan khusus kepolisian, Taman Nasional Lorentz, dan logistik penerbangan charter/helikopter ke Basecamp Yellow Valley',
      'Mountain guide ekspedisi senior berlisensi, perlengkapan tali tetap (fixed rope), dan telepon satelit darurat',
      'Tenda ekspedisi gunung tinggi (high-altitude dome), tenda makan basecamp, dan suplai logistik penuh',
      'Tabung oksigen medis darurat dan pulse oximeter pemantau aklimatisasi harian'
    ],
    ARRAY[
      'Penerbangan komersial menuju Timika / Nabire PP',
      'Perlengkapan teknis personal (sepatu mountaineering double/gore-tex, harness, jumar, figure-8/ATC, helm, down jacket -10°C)',
      'Asuransi evakuasi helikopter ketinggian tinggi (wajib dimiliki setiap anggota ekspedisi)'
    ],
    ARRAY[
      'Program latihan fisik terstruktur minimal 3-6 bulan dan pelatihan khusus teknik SRT/fixed-rope climbing',
      'Pemeriksaan jantung (EKG treadmill) dan paru-paru lengkap sebelum keberangkatan',
      'Kesiapan waktu fleksibel mengantisipasi penundaan cuaca penerbangan pegunungan Papua'
    ],
    ARRAY[
      'Risiko Acute Mountain Sickness (AMS), hipotermia berat, dan badai salju khatulistiwa sangat nyata di atas 4.200 mdpl.',
      'Keputusan turn-around time (batas jam putar balik) oleh pemimpin ekspedisi bersifat mutlak demi keselamatan nyawa.'
    ],
    'Kuota sangat terbatas dan memerlukan pendaftaran serta verifikasi kualifikasi peserta beberapa bulan sebelumnya.',
    '/images/carstensz-pyramid.jpg',
    'Barisan puncak batu gamping tajam dan hamparan salju gletser abadi Pegunungan Carstensz Puncak Jaya Papua',
    FALSE,
    43,
    20
  )
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  region = EXCLUDED.region,
  activity_category = EXCLUDED.activity_category,
  difficulty = EXCLUDED.difficulty,
  duration = EXCLUDED.duration,
  price_note = EXCLUDED.price_note,
  short_description = EXCLUDED.short_description,
  long_description = EXCLUDED.long_description,
  highlights = EXCLUDED.highlights,
  fitness_requirement = EXCLUDED.fitness_requirement,
  included_items = EXCLUDED.included_items,
  excluded_items = EXCLUDED.excluded_items,
  preparation = EXCLUDED.preparation,
  safety_notes = EXCLUDED.safety_notes,
  operational_notice = EXCLUDED.operational_notice,
  image_url = EXCLUDED.image_url,
  image_alt = EXCLUDED.image_alt,
  featured = EXCLUDED.featured,
  booking_count = EXCLUDED.booking_count,
  sort_order = EXCLUDED.sort_order,
  updated_at = NOW();

-- Tautkan destinasi Kalimantan, Sulawesi, dan Maluku & Papua ke paket utamanya
-- serta ganti foto destinasi Sulawesi dengan foto asli menara karst Rammang-Rammang
UPDATE destinations
   SET related_package_slug = 'bamboo-rafting-sungai-loksado'
 WHERE id = 'dest-kalimantan';

UPDATE destinations
   SET related_package_slug = 'wall-diving-bunaken-wakatobi',
       image_url = '/images/karst-rammang.jpg',
       image_alt = 'Gugusan menara tebing batu kapur karst Rammang-Rammang menjulang di balik pepohonan tropis Sulawesi'
 WHERE id = 'dest-sulawesi';

UPDATE destinations
   SET related_package_slug = 'deep-sea-exploration-raja-ampat'
 WHERE id = 'dest-malukupapua';

COMMIT;
