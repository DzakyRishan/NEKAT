-- =====================================================================
-- Migrasi 003: ganti foto yang tidak relevan dengan foto lokasi asli
-- Foto disimpan di folder public/images (sumber: Wikimedia Commons,
-- kredit lengkap ada di config/photo-credits.ts dan tampil di footer).
--
--   Kawah Ijen   : foto figur anime       -> danau kawah Ijen
--   Rinjani      : gunung di Nepal        -> kaldera Segara Anak, Rinjani
--   Bromo        : SUV di gurun Amerika   -> jip di lautan pasir Bromo
--   Citarik      : kampung di Italia      -> tim arung jeram di jeram berbatu
--   Kalimantan   : kastil di Eropa        -> sungai tropis di rimba Kalimantan
--
-- Dijalankan SETELAH schema.sql + seed.sql (untuk database yang sudah ada,
-- termasuk Supabase). Tidak menghapus data dan aman dijalankan ulang.
-- =====================================================================

-- Kawah Ijen (hanya dipakai paket ijen-crater-trek)
UPDATE packages SET image_url = '/images/kawah-ijen.jpg'
 WHERE image_url LIKE '%photo-1578632767115-351597cf2477%' OR image_url = '/images/kawah-ijen.jpg';

-- Gunung Rinjani (paket, destinasi, galeri, kategori)
UPDATE packages     SET image_url = '/images/gunung-rinjani.jpg' WHERE image_url LIKE '%photo-1544735716-392fe2489ffa%';
UPDATE destinations SET image_url = '/images/gunung-rinjani.jpg' WHERE image_url LIKE '%photo-1544735716-392fe2489ffa%';
UPDATE gallery      SET image_url = '/images/gunung-rinjani.jpg' WHERE image_url LIKE '%photo-1544735716-392fe2489ffa%';
UPDATE categories   SET image_url = '/images/gunung-rinjani.jpg' WHERE image_url LIKE '%photo-1544735716-392fe2489ffa%';

-- Bromo (paket, destinasi, galeri, kategori)
UPDATE packages     SET image_url = '/images/bromo-jeep.jpg' WHERE image_url LIKE '%photo-1533473359331-0135ef1b58bf%';
UPDATE destinations SET image_url = '/images/bromo-jeep.jpg' WHERE image_url LIKE '%photo-1533473359331-0135ef1b58bf%';
UPDATE gallery      SET image_url = '/images/bromo-jeep.jpg' WHERE image_url LIKE '%photo-1533473359331-0135ef1b58bf%';
UPDATE categories   SET image_url = '/images/bromo-jeep.jpg' WHERE image_url LIKE '%photo-1533473359331-0135ef1b58bf%';

-- Citarik
UPDATE packages SET image_url = '/images/arung-jeram-citarik.jpg'
 WHERE image_url LIKE '%photo-1516483638261-f4dbaf036963%';

-- Kalimantan
UPDATE destinations SET image_url = '/images/sungai-kalimantan.jpg'
 WHERE image_url LIKE '%photo-1518709268805-4e9042af9f23%';

-- Teks alt yang perlu disesuaikan dengan foto baru
UPDATE packages SET image_alt = 'Jip off-road 4x4 melintas di lautan pasir vulkanik Bromo dengan dinding kaldera di latar belakang'
 WHERE image_alt = 'Iring-iringan jip off-road 4x4 menembus lautan pasir vulkanik di pagi hari';
UPDATE gallery SET image_alt = 'Kaldera Gunung Rinjani dengan danau Segara Anak dan lautan awan dari atas punggungan'
 WHERE image_alt = 'Pendaki berdiri di atas punggungan bukit berlatar lautan awan dan puncak gunung';
UPDATE categories SET image_alt = 'Kaldera Gunung Rinjani dengan danau Segara Anak di bawah awan'
 WHERE image_alt = 'Pendaki di punggungan gunung vulkanik dengan kabut pagi';
