-- =====================================================================
-- Migrasi 001: tabel users + kolom inquiries.user_id
-- Untuk database yang SUDAH ada (sudah menjalankan schema.sql versi lama).
-- Tidak menghapus data apa pun dan aman dijalankan ulang.
-- Database baru cukup menjalankan schema.sql terbaru, tidak perlu file ini.
-- =====================================================================

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT,
  image         TEXT,
  provider      TEXT NOT NULL DEFAULT 'credentials'
                  CHECK (provider IN ('credentials', 'google')),
  role          TEXT NOT NULL DEFAULT 'user'
                  CHECK (role IN ('user', 'admin')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE inquiries
  ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users (id) ON DELETE SET NULL;
