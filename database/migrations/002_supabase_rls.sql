-- =====================================================================
-- Migrasi 002: kunci tabel dari Data API Supabase
-- Jalankan di Supabase SQL Editor SETELAH schema.sql + seed.sql.
--
-- Supabase membuka tabel di schema `public` lewat REST API (pakai anon key).
-- Dengan RLS aktif tanpa policy, akses lewat API ditolak semua,
-- sedangkan aplikasi tetap jalan karena konek langsung sebagai role `postgres`
-- (role pemilik tabel melewati RLS).
-- Aman dijalankan ulang.
-- =====================================================================

ALTER TABLE categories   ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages     ENABLE ROW LEVEL SECURITY;
ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs         ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery      ENABLE ROW LEVEL SECURITY;
ALTER TABLE users        ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries    ENABLE ROW LEVEL SECURITY;
