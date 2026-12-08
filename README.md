# NEKAT — Paket Wisata Ekstrem & Adventure Indonesia

Website paket wisata petualangan (pendakian, arung jeram, paralayang, surfing, panjat tebing, off-road) untuk mata kuliah Web Programming for Business.

## Tech stack

| Bagian | Teknologi |
|---|---|
| Frontend | Next.js 15 (App Router), React 19, Tailwind CSS 4 |
| Backend | Next.js Route Handlers (`app/api/**/route.js`, JavaScript) |
| Database | PostgreSQL (lokal, dikelola lewat pgAdmin) dengan driver `pg` |

## Struktur folder

```
app/            halaman Next.js + app/api/ (endpoint backend)
components/     komponen UI (layout, sections, ui)
data/           data statis lama (sumber seed.sql)
database/       schema.sql + seed.sql
lib/            db.js (koneksi Postgres), api.js (helper respons)
types/          tipe TypeScript
```

## Setup lokal

1. Install dependency:
   ```
   npm install
   ```
2. Di pgAdmin, buat database (mis. `NEKAT`), buka **Query Tool**, jalankan `database/schema.sql` lalu `database/seed.sql`.
3. Salin `.env.example` menjadi `.env.local`, isi password dan nama database kamu.
4. Jalankan:
   ```
   npm run dev
   ```
5. Buka http://localhost:3000 (website) dan http://localhost:3000/api/packages (cek API).

## Endpoint API

| Method | URL | Keterangan |
|---|---|---|
| GET | `/api/packages` | Filter: `?category=`, `?difficulty=`, `?featured=` |
| GET | `/api/packages/[slug]` | Detail paket, 404 jika tidak ada |
| GET | `/api/categories` | Kategori aktivitas |
| GET | `/api/destinations` | Destinasi per wilayah |
| GET | `/api/faqs` | FAQ |
| GET | `/api/gallery` | Galeri foto |
| POST | `/api/inquiries` | Simpan formulir konsultasi (422 jika data tidak valid) |

## Catatan

- Jangan commit `.env.local`, isinya password database.
- Script npm memanggil `node node_modules/...` langsung supaya tetap jalan walaupun nama folder mengandung `&` di Windows.
