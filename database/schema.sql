-- =====================================================================
-- NEKAT — Skema Database PostgreSQL
-- Jalankan file ini dulu (Query Tool di pgAdmin), baru seed.sql.
-- Aman dijalankan ulang: tabel lama dihapus lalu dibuat ulang.
-- =====================================================================

DROP TABLE IF EXISTS inquiries    CASCADE;
DROP TABLE IF EXISTS users        CASCADE;
DROP TABLE IF EXISTS gallery      CASCADE;
DROP TABLE IF EXISTS faqs         CASCADE;
DROP TABLE IF EXISTS destinations CASCADE;
DROP TABLE IF EXISTS packages     CASCADE;
DROP TABLE IF EXISTS categories   CASCADE;

-- ---------------------------------------------------------------------
-- Kategori aktivitas (mountain, water, air, rock, offroad, ocean)
-- ---------------------------------------------------------------------
CREATE TABLE categories (
  id                    TEXT PRIMARY KEY,
  number                TEXT NOT NULL,
  name                  TEXT NOT NULL,
  tagline               TEXT NOT NULL,
  description           TEXT NOT NULL,
  image_url             TEXT NOT NULL,
  image_alt             TEXT NOT NULL,
  featured_destinations TEXT NOT NULL
);

-- ---------------------------------------------------------------------
-- Paket petualangan
-- ---------------------------------------------------------------------
CREATE TABLE packages (
  id                  TEXT PRIMARY KEY,
  slug                TEXT NOT NULL UNIQUE,
  name                TEXT NOT NULL,
  location            TEXT NOT NULL,
  region              TEXT NOT NULL CHECK (region IN (
                        'Sumatera', 'Jawa', 'Bali & Nusa Tenggara',
                        'Kalimantan', 'Sulawesi', 'Maluku & Papua')),
  activity_category   TEXT NOT NULL REFERENCES categories(id),
  difficulty          TEXT NOT NULL CHECK (difficulty IN ('MENENGAH', 'MENANTANG', 'EKSTREM')),
  duration            TEXT,
  price_from          INTEGER CHECK (price_from IS NULL OR price_from >= 0), -- NULL = perlu konfirmasi
  price_note          TEXT,
  short_description   TEXT NOT NULL,
  long_description    TEXT NOT NULL,
  highlights          TEXT[] NOT NULL DEFAULT '{}',
  fitness_requirement TEXT,
  included_items      TEXT[] NOT NULL DEFAULT '{}',
  excluded_items      TEXT[] NOT NULL DEFAULT '{}',
  preparation         TEXT[] NOT NULL DEFAULT '{}',
  safety_notes        TEXT[] NOT NULL DEFAULT '{}',
  operational_notice  TEXT,
  image_url           TEXT NOT NULL,
  image_alt           TEXT NOT NULL,
  featured            BOOLEAN NOT NULL DEFAULT FALSE,
  booking_count       INTEGER NOT NULL DEFAULT 45 CHECK (booking_count >= 0),
  sort_order          INTEGER NOT NULL DEFAULT 0,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_packages_category   ON packages (activity_category);
CREATE INDEX idx_packages_difficulty ON packages (difficulty);

-- ---------------------------------------------------------------------
-- Destinasi per wilayah Indonesia
-- ---------------------------------------------------------------------
CREATE TABLE destinations (
  id                   TEXT PRIMARY KEY,
  name                 TEXT NOT NULL,
  region               TEXT NOT NULL,
  terrain_type         TEXT NOT NULL,
  description          TEXT NOT NULL,
  sample_activities    TEXT[] NOT NULL DEFAULT '{}',
  image_url            TEXT NOT NULL,
  image_alt            TEXT NOT NULL,
  related_package_slug TEXT REFERENCES packages(slug) ON UPDATE CASCADE ON DELETE SET NULL,
  sort_order           INTEGER NOT NULL DEFAULT 0
);

-- ---------------------------------------------------------------------
-- FAQ
-- ---------------------------------------------------------------------
CREATE TABLE faqs (
  id         TEXT PRIMARY KEY,
  category   TEXT,
  question   TEXT NOT NULL,
  answer     TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- ---------------------------------------------------------------------
-- Galeri foto
-- ---------------------------------------------------------------------
CREATE TABLE gallery (
  id         TEXT PRIMARY KEY,
  title      TEXT NOT NULL,
  location   TEXT NOT NULL,
  category   TEXT NOT NULL,
  image_url  TEXT NOT NULL,
  image_alt  TEXT NOT NULL,
  aspect     TEXT NOT NULL CHECK (aspect IN ('wide', 'tall', 'square')),
  caption    TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- ---------------------------------------------------------------------
-- Akun pengguna (login email/password atau Google)
-- password_hash NULL untuk akun yang hanya login lewat Google.
-- Jadikan admin: UPDATE users SET role = 'admin' WHERE email = '...';
-- ---------------------------------------------------------------------
CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,   -- selalu disimpan huruf kecil
  password_hash TEXT,
  image         TEXT,
  provider      TEXT NOT NULL DEFAULT 'credentials'
                  CHECK (provider IN ('credentials', 'google')),
  role          TEXT NOT NULL DEFAULT 'user'
                  CHECK (role IN ('user', 'admin')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------
-- Inquiry / formulir konsultasi dari pengunjung (data baru)
-- ---------------------------------------------------------------------
CREATE TABLE inquiries (
  id                SERIAL PRIMARY KEY,
  user_id           INTEGER REFERENCES users (id) ON DELETE SET NULL,
  name              TEXT NOT NULL,
  whatsapp          TEXT NOT NULL,
  package_interest  TEXT NOT NULL,
  destination       TEXT NOT NULL,
  travel_date       TEXT,               -- teks bebas, mis. "Akhir November 2026"
  participant_count INTEGER NOT NULL CHECK (participant_count BETWEEN 1 AND 100),
  experience_level  TEXT,
  notes             TEXT,
  consent           BOOLEAN NOT NULL CHECK (consent = TRUE),
  status            TEXT NOT NULL DEFAULT 'baru'
                      CHECK (status IN ('baru', 'dihubungi', 'deal', 'batal')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_inquiries_created_at ON inquiries (created_at DESC);
