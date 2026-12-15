# NEKAT — Paket Wisata Ekstrem & Adventure Indonesia

Website paket wisata petualangan (pendakian, arung jeram, paralayang, surfing, panjat tebing, off-road) untuk mata kuliah Web Programming for Business.

## Tech stack

| Bagian | Teknologi |
|---|---|
| Frontend | Next.js 15 (App Router), React 19, Tailwind CSS 4 (komponen `.tsx`) |
| Backend | Next.js Route Handlers (`app/api/**/route.js`) + Server Actions (`app/admin/actions.js`), JavaScript |
| Database utama | PostgreSQL dengan driver `pg` (lokal lewat pgAdmin, atau Supabase saat online) |
| Login | Firebase Authentication (Google & email/password), disinkronkan ke tabel `users` + cookie sesi HttpOnly |
| Rating & ulasan | Cloud Firestore (koleksi `reviews`) + `firestore.rules` |
| Hosting | Vercel |

## Fitur

- Katalog paket, kategori, destinasi, galeri, FAQ (data dari PostgreSQL)
- Formulir konsultasi (wajib login), tersimpan di tabel `inquiries`
- Login Google / email + password, **lupa password** (link reset dikirim Firebase ke email)
- Rating & ulasan per paket: 1 akun = 1 ulasan per paket, komentar wajib 10–500 karakter, nama & foto diambil dari akun; ulasan bintang 4–5 tampil di blok "Kata mereka yang sudah NEKAT" di beranda
- Halaman admin:
  - `/admin` — daftar inquiry + ubah status (baru / dihubungi / deal / batal)
  - `/admin/paket` — **CRUD paket**: tambah, edit, hapus

## Struktur folder

```
app/              halaman Next.js
  api/            endpoint backend (JavaScript)
  admin/          halaman admin + actions.js (server actions)
  admin/paket/    CRUD paket
  login/          halaman masuk / daftar
components/       komponen UI (layout, sections, ui, auth)
config/           brand, kredit foto, konfigurasi Firebase publik
database/         schema.sql + seed.sql + migrations/
lib/              db.js, queries.js, api.js, auth.js, firebase.ts, firebase-admin.ts, reviews.ts
public/images/    foto lokasi + logo NEKAT
firestore.rules   aturan keamanan Firestore (salin ke Firebase Console)
types/            tipe TypeScript
```

## Setup lokal

1. Install dependency:
   ```
   npm install
   ```
2. Di pgAdmin, buat database `NEKAT`, buka **Query Tool**, jalankan `database/schema.sql` lalu `database/seed.sql`.
   Database lama? Jalankan migrasi yang belum pernah dijalankan di `database/migrations/` secara berurutan (`001_users.sql`, `003_foto_lokasi_asli.sql`). `002_supabase_rls.sql` khusus Supabase.
3. Salin `.env.example` menjadi `.env.local`, isi:
   - `DATABASE_URL` — mis. `postgresql://postgres:password@localhost:5432/NEKAT`
   - `AUTH_SECRET` — string acak panjang (untuk tanda tangan cookie sesi)
   - `NEXT_PUBLIC_FIREBASE_*` — dari Firebase Console → Project settings → Your apps
4. Jalankan:
   ```
   npm run dev
   ```
5. Buka http://localhost:3000 (website) dan http://localhost:3000/api/packages (cek API).

## Setup Firebase

1. **Authentication → Sign-in method**: aktifkan **Google** dan **Email/Password**.
2. **Authentication → Settings → Authorized domains**: tambahkan domain Vercel kalau sudah online.
3. **Firestore Database**: buat database (mode Production), lalu di tab **Rules** tempel isi `firestore.rules` dan klik **Publish**.
4. Email reset password bisa diubah bahasanya/isinya di **Authentication → Templates → Password reset**.

## Admin

1. Daftar/masuk di website dengan akun yang akan jadi admin.
2. Jalankan di pgAdmin (atau Supabase SQL Editor):
   ```sql
   UPDATE users SET role = 'admin' WHERE email = 'emailkamu@gmail.com';
   ```
3. Keluar lalu masuk lagi, buka http://localhost:3000/admin.

Untuk menghapus ulasan siapa pun di Firestore, UID admin juga dicantumkan di `firestore.rules` dan `lib/firebase.ts` (`ADMIN_UID`).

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
| POST | `/api/auth/session` | Verifikasi ID token Firebase, sinkron user ke DB, buat cookie sesi |
| POST | `/api/auth/logout` | Hapus cookie sesi server |

Tambah/edit/hapus paket tidak lewat API publik, tetapi lewat Server Actions di `app/admin/actions.js` yang selalu mengecek `role = 'admin'` di server.

## Deploy (Vercel + Supabase)

1. Buat project Supabase, jalankan `schema.sql`, `seed.sql`, lalu semua file di `database/migrations/` lewat SQL Editor.
2. Di Vercel → Settings → Environment Variables, isi variabel yang sama dengan `.env.local` (`DATABASE_URL` pakai connection string Supabase; SSL otomatis aktif untuk database non-lokal).
3. Tambahkan domain Vercel ke Authorized domains Firebase.

## Catatan

- Jangan commit `.env.local`, isinya password database dan secret.
- Script npm memanggil `node node_modules/...` langsung supaya tetap jalan walaupun nama folder mengandung `&` di Windows.
- Foto lokasi dari Wikimedia Commons (CC BY-SA). Kreditnya tampil di footer ("Kredit foto") dan tercatat di `config/photo-credits.ts`.
