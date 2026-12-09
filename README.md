# NEKAT — Paket Wisata Ekstrem & Adventure Indonesia

Website paket wisata petualangan (pendakian, arung jeram, paralayang, surfing, panjat tebing, off-road) untuk mata kuliah Web Programming for Business.

## Tech stack

| Bagian | Teknologi |
|---|---|
| Frontend | Next.js 15 (App Router), React 19, Tailwind CSS 4 |
| Backend | Next.js Route Handlers (`app/api/**/route.js`, JavaScript) |
| Database | PostgreSQL (lokal, dikelola lewat pgAdmin) dengan driver `pg` |
| Login | Firebase Auth (Google & email/password), disinkronkan ke tabel `users` PostgreSQL + cookie sesi HttpOnly |

## Struktur folder

```
app/            halaman Next.js + app/api/ (endpoint backend)
components/     komponen UI (layout, sections, ui)
data/           data statis lama (sumber seed.sql)
database/       schema.sql + seed.sql + migrations/
lib/            db.js (koneksi Postgres), api.js (helper respons), auth.js (sesi server), firebase*.ts, queries.js
types/          tipe TypeScript
```

## Setup lokal

1. Install dependency:
   ```
   npm install
   ```
2. Di pgAdmin, buat database (mis. `NEKAT`), buka **Query Tool**, jalankan `database/schema.sql` lalu `database/seed.sql`.
   Database lama (dibuat sebelum ada fitur login)? Cukup jalankan `database/migrations/001_users.sql`, data tidak terhapus.
3. Salin `.env.example` menjadi `.env.local`, isi `DATABASE_URL`, `AUTH_SECRET`, dan variabel `NEXT_PUBLIC_FIREBASE_*` dari Firebase Console.
4. Jalankan:
   ```
   npm run dev
   ```
5. Buka http://localhost:3000 (website) dan http://localhost:3000/api/packages (cek API).

## Login & admin

- Pengunjung bisa melihat semua halaman tanpa login. Login baru diminta saat mengirim formulir konsultasi.
- Tombol **Masuk** di navbar membuka `/login` (tab Masuk / Daftar, plus tombol Google).
- **Login Firebase:** aktifkan provider **Google** dan **Email/Password** di Firebase Console (*Authentication → Sign-in method*), lalu isi `NEXT_PUBLIC_FIREBASE_*` di `.env.local`.
- **Jadikan akun admin** (setelah daftar di website), jalankan di pgAdmin:
  ```sql
  UPDATE users SET role = 'admin' WHERE email = 'emailkamu@gmail.com';
  ```
  Lalu buka http://localhost:3000/admin untuk melihat inquiry dan mengubah statusnya.

## Endpoint API

| Method | URL | Keterangan |
|---|---|---|
| GET | `/api/packages` | Filter: `?category=`, `?difficulty=`, `?featured=` |
| GET | `/api/packages/[slug]` | Detail paket, 404 jika tidak ada |
| GET | `/api/categories` | Kategori aktivitas |
| GET | `/api/destinations` | Destinasi per wilayah |
| GET | `/api/faqs` | FAQ |
| GET | `/api/gallery` | Galeri foto |
| POST | `/api/inquiries` | Simpan formulir konsultasi. Wajib login (401), 422 jika data tidak valid |
| POST | `/api/auth/session` | Verifikasi ID token Firebase, sinkron user ke DB, dan buat cookie sesi |
| POST | `/api/auth/logout` | Hapus cookie sesi server |

## Catatan

- Jangan commit `.env.local`, isinya password database.
- Script npm memanggil `node node_modules/...` langsung supaya tetap jalan walaupun nama folder mengandung `&` di Windows.
