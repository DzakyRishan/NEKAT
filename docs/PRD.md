# PRD — NEKAT (Paket Wisata Ekstrem & Adventure Indonesia)

| | |
|---|---|
| **Produk** | NEKAT — platform katalog & konsultasi paket wisata petualangan ekstrem |
| **Mata kuliah** | Web Programming for Business |
| **Pemilik** | Dzaky Rishan |
| **Status** | v1.0 — live di Vercel |
| **Repositori** | https://github.com/DzakyRishan/NEKAT |

---

## 1. Latar belakang & masalah

Wisata petualangan ekstrem di Indonesia (pendakian, arung jeram, paralayang, surfing, panjat tebing, off-road) tersebar di banyak operator kecil tanpa informasi yang terstandar. Calon peserta sulit membandingkan tingkat kesulitan, syarat fisik, keselamatan, dan harga sebelum memutuskan. Operator juga kehilangan calon peserta karena konsultasi awal berantakan (lewat chat pribadi, tanpa data terstruktur).

NEKAT menyatukan katalog paket yang transparan, formulir konsultasi yang terarah ke admin, dan ulasan nyata dari peserta, dalam satu situs.

## 2. Tujuan

1. Calon peserta bisa menelusuri paket per kategori/wilayah/kesulitan dan memahami risiko + syarat sebelum mendaftar.
2. Setiap minat (inquiry) tercatat rapi untuk ditindaklanjuti admin, bukan hilang di chat.
3. Kepercayaan dibangun lewat ulasan nyata peserta (rating + komentar) yang terverifikasi akun.
4. Admin bisa mengelola katalog paket sendiri tanpa menyentuh kode.

### Metrik keberhasilan (indikatif)
- % pengunjung yang mengirim inquiry (target konversi)
- Jumlah inquiry berstatus "deal"
- Jumlah ulasan masuk per paket

## 3. Pengguna & peran

| Peran | Kebutuhan |
|---|---|
| **Pengunjung** | Lihat katalog, destinasi, galeri, FAQ tanpa login |
| **Peserta terdaftar** | Kirim inquiry konsultasi; beri rating & ulasan paket |
| **Admin** | Lihat & kelola inquiry; CRUD paket; hapus ulasan yang melanggar |

## 4. Lingkup fitur (v1.0)

### 4.1 Katalog & konten publik
- Daftar paket dengan filter kategori, wilayah, tingkat kesulitan, unggulan
- Detail paket: deskripsi, highlight, syarat kebugaran, termasuk/tidak termasuk, persiapan, catatan keselamatan, harga (atau "konfirmasi")
- Halaman destinasi per wilayah, galeri foto, FAQ

### 4.2 Autentikasi
- Login/daftar via Google atau email+password (Firebase Authentication)
- Lupa password (link reset dikirim Firebase ke email)
- Sesi server lewat cookie HttpOnly; data user disinkron ke tabel `users`

### 4.3 Konsultasi (inquiry)
- Formulir konsultasi wajib login
- Validasi di server; tersimpan di tabel `inquiries` dengan status `baru → dihubungi → deal → batal`

### 4.4 Rating & ulasan
- 1 akun = 1 ulasan per paket
- Rating bintang 1–5, komentar wajib 10–500 karakter
- Nama & foto diambil dari akun (terasa nyata)
- Ulasan bintang ≥4 tampil di blok "Kata mereka yang sudah NEKAT" di beranda
- Disimpan di Cloud Firestore; aturan akses di `firestore.rules`

### 4.5 Admin
- `/admin` — daftar inquiry + ubah status
- `/admin/paket` — CRUD paket (tambah, edit, hapus) dengan validasi server
- Akses admin dicek ulang di server (`role = 'admin'`)

### 4.6 Branding
- Logo NEKAT di navbar, footer, dan favicon
- Foto lokasi asli (Wikimedia Commons, CC BY-SA) dengan kredit di footer

## 5. Di luar lingkup (v1.0)
- Pembayaran / booking online
- Dashboard analitik admin
- Multi-bahasa
- Aplikasi mobile
- Notifikasi email otomatis ke admin saat ada inquiry baru

## 6. Arsitektur teknis

| Lapisan | Teknologi |
|---|---|
| Frontend | Next.js 15 (App Router), React 19, Tailwind CSS 4 |
| Backend | Next.js Route Handlers + Server Actions (JavaScript) |
| Database utama | PostgreSQL via driver `pg` — lokal (pgAdmin) saat dev, Supabase saat live |
| Auth | Firebase Authentication + cookie sesi HttpOnly |
| Rating | Cloud Firestore + `firestore.rules` |
| Hosting | Vercel |

**Catatan environment:** dev memakai PostgreSQL lokal (`localhost:5432/NEKAT`); produksi memakai Supabase. Keduanya dikelola terpisah — perubahan skema/data harus dijalankan di masing-masing lewat migrasi di `database/migrations/`.

## 7. Model data (ringkas)

- `categories` — kategori aktivitas (mountain, water, air, rock, offroad, ocean)
- `packages` — paket petualangan (slug, wilayah, kesulitan, harga, highlight, keselamatan, dll.)
- `destinations` — destinasi per wilayah, bisa menautkan paket
- `faqs`, `gallery` — konten pendukung
- `users` — akun (role `user`/`admin`, provider `credentials`/`google`)
- `inquiries` — formulir konsultasi (status terkelola admin)
- `reviews` (Firestore) — ulasan: `userId`, `packageSlug`, `rating`, `comment`, `author`, `authorPhoto`, `createdAt`

## 8. Alur utama

1. **Telusuri → konsultasi:** pengunjung buka katalog → buka detail paket → klik "Tanyakan" → diminta login → isi formulir → inquiry masuk ke admin.
2. **Beri ulasan:** peserta login → buka paket → beri bintang + komentar → ulasan tampil, bila ≥4 bintang ikut di beranda.
3. **Admin kelola:** admin login → `/admin` tindak lanjuti inquiry (ubah status) → `/admin/paket` tambah/edit/hapus paket.

## 9. Persyaratan non-fungsional
- **Keamanan:** query berparameter (anti SQL injection); verifikasi role admin di server; aturan Firestore membatasi tulis ke pemilik akun; secret hanya di env.
- **Aksesibilitas:** alt text pada gambar, label pada kontrol form.
- **Hak cipta:** foto berlisensi CC dengan atribusi di footer.
- **Portabilitas:** script npm memanggil `node node_modules/...` langsung agar jalan walau nama folder mengandung `&` di Windows.

## 10. Risiko & mitigasi
- **Data dev ≠ data live** → migrasi dijalankan terpisah di pgAdmin dan Supabase; didokumentasikan di README.
- **Ulasan menyinggung** → admin dapat menghapus ulasan; aturan `firestore.rules` membatasi penulisan.
- **Index Firestore** → query ulasan dirancang tanpa composite index (pengurutan di browser) agar tidak perlu konfigurasi tambahan.

## 11. Status rilis
- Semua fitur v1.0 sudah di branch `main` dan ter-deploy ke Vercel.
- **Tindakan tersisa:** jalankan migrasi `003_foto_lokasi_asli.sql` di Supabase agar foto lokasi asli tampil di situs live (saat ini dev sudah, live belum).
