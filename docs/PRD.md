# Product Requirements Document (PRD)
## NEKAT — Platform Katalog & Konsultasi Paket Wisata Ekstrem Indonesia

| Informasi Dokumen | Detail |
|---|---|
| **Nama Produk** | NEKAT (*NEKAT Outdoor Adventure Indonesia*) |
| **Tagline** | *Uji Nyali. Jelajahi Indonesia.* |
| **Mata Kuliah** | Web Programming for Business |
| **Pemilik Produk** | Dzaky Rishan |
| **Versi & Status** | v1.1 — Live di Production (`https://nekat.vercel.app`) |
| **Repositori** | https://github.com/DzakyRishan/NEKAT |
| **Terakhir Diperbarui** | Desember 2026 |

---

## 1. Ringkasan Eksekutif (*Executive Summary*)

**NEKAT** adalah platform web katalog, kurasi, dan konsultasi paket wisata petualangan ekstrem di seluruh kepulauan Indonesia (Sumatera, Jawa, Bali & Nusa Tenggara, Kalimantan, Sulawesi, serta Maluku & Papua). Berbeda dari wisata rekreasi biasa, wisata ekstrem (pendakian gunung tinggi, arung jeram arus deras, paralayang tandem, *sport rock climbing*, ekspedisi 4x4, hingga *wall/drift diving*) memiliki variabel keselamatan, kuota perizinan konservasi (*simaksi*), kondisi cuaca, serta syarat kesiapan fisik yang tidak bisa langsung dibeli secara impulsif tanpa verifikasi pra-keberangkatan.

NEKAT menjawab kebutuhan tersebut dengan menggabungkan:
1. **Katalog 18 paket terkurasi** dengan mode tampilan **Disukai Pengunjung (Terpopuler)**, indikator antusiasme pemesan, filter multi-dimensi, dan transparansi standar keselamatan.
2. **Eksplorasi Bentang Alam 6 Wilayah** yang tersinkronisasi otomatis secara *real-time* dengan database paket.
3. **Alur Konsultasi Terstruktur (Database + WhatsApp)** dengan kurasi dua arah Wilayah ↔ Aktivitas, pencatatan *lead/inquiry* ke PostgreSQL untuk ditindaklanjuti admin, lalu penerusan pesan terformat langsung ke WhatsApp tim operasional.
4. **Ulasan Peserta Terverifikasi** berbasis akun menggunakan Cloud Firestore untuk membangun kepercayaan (*social proof*) nyata.
5. **Panel Admin Terintegrasi** untuk mengelola status *inquiry* calon peserta serta CRUD paket wisata tanpa perlu mengubah kode sumber.

---

## 2. Latar Belakang & Rumusan Masalah

### 2.1 Masalah Calon Peserta (*Traveler Pain Points*)
- **Informasi tersebar & tidak terstandar:** Paket wisata ekstrem dikelola banyak operator lokal kecil dengan informasi syarat fisik, perlengkapan, dan mitigasi risiko yang minim.
- **Sulit memilih aktivitas yang sesuai wilayah & kemampuan:** Pengunjung bingung memetakan aktivitas ekstrem apa yang tersedia di pulau tujuan dan mana paket yang paling diminati peserta lain.
- **Konsultasi awal tidak terarah:** Menanyakan paket lewat chat manual sering berulang dari nol tanpa format data rencana perjalanan yang jelas.

### 2.2 Masalah Bisnis / Operator (*Business Pain Points*)
- **Kehilangan *leads* di chat pribadi:** Pesan WhatsApp yang masuk tanpa pencatatan database membuat admin sulit melacak mana calon peserta yang berstatus *baru*, *dihubungi*, *deal*, atau *batal*.
- **Pembaruan katalog lambat:** Menambah atau mengubah paket wisata biasanya membutuhkan bantuan developer jika tidak tersedia halaman manajemen konten (CRUD) khusus admin.

---

## 3. Tujuan Produk & Metrik Keberhasilan (*Goals & KPIs*)

### 3.1 Tujuan Produk
1. Menyajikan katalog petualangan ekstrem lintas 6 wilayah Indonesia dengan informasi risiko, syarat fisik, fasilitas, dan foto aktivitas nyata.
2. Menonjolkan paket yang paling disukai pengunjung serta indikator jumlah pemesan agar membantu pengambilan keputusan pengunjung baru.
3. Mencatat 100% pengajuan konsultasi ke dalam database PostgreSQL sebelum mengarahkan percakapan ke WhatsApp resmi operasional.
4. Memberikan kemandirian penuh kepada admin untuk mengelola *pipeline inquiry* dan katalog paket (CRUD) secara langsung melalui antarmuka web.

### 3.2 Indikator Keberhasilan (*Key Metrics*)
| Metrik | Definisi | Target Indikatif |
|---|---|---|
| **Inquiry Conversion Rate** | Persentase pengunjung terdaftar yang mengirim formulir konsultasi | ≥ 5% dari pengguna login |
| **Deal Rate** | Rasio *inquiry* yang berubah status dari `baru` menjadi `deal` di `/admin` | ≥ 25% dari total *inquiry* |
| **Verified Review Submission** | Jumlah ulasan terverifikasi (rating 1–5 + komentar) pada detail paket | ≥ 1 ulasan per paket populer |
| **Catalog Sync Accuracy** | Kesesuaian daftar aktivitas antara katalog paket, bagian Bentang Alam, dan form konsultasi | 100% sinkron otomatis |

---

## 4. Target Pengguna, Persona & *User Stories*

### 4.1 Peran Pengguna (*User Roles*)
| Peran | Akses & Kemampuan Utama |
|---|---|
| **Pengunjung Umum (*Guest*)** | Menjelajahi beranda, paket terpopuler & seluruh paket, filter kategori/wilayah/kesulitan, melihat detail paket, membaca ulasan, galeri, dan FAQ tanpa wajib login. |
| **Peserta Terdaftar (*Authenticated User*)** | Seluruh akses pengunjung + mengirim formulir konsultasi ke database & WhatsApp + menulis/memperbarui/menghapus ulasan milik sendiri pada tiap paket. |
| **Admin Operasional (*Admin*)** | Seluruh akses peserta + mengakses `/admin` (manajemen & filter status *inquiry*), mengakses `/admin/paket` (tambah, edit, hapus paket & atur angka pemesan awal), serta moderasi (hapus) ulasan yang melanggar di paket mana pun. |

### 4.2 *User Stories* Utama
- **US-01 (Kurasi Populer):** *Sebagai pengunjung baru*, saya ingin langsung melihat daftar aktivitas yang paling disukai pengunjung beserta jumlah pemesannya, agar saya punya referensi paket favorit yang terpercaya.
- **US-02 (Eksplorasi Wilayah):** *Sebagai pengunjung*, saya ingin melihat bentang alam 6 wilayah Indonesia beserta daftar paket aktif di tiap pulau, dan bisa langsung mengeklik nama aktivitas untuk membaca detailnya.
- **US-03 (Filter Kesiapan Fisik):** *Sebagai calon peserta*, saya ingin memfilter paket berdasarkan kategori aktivitas, pulau, dan tingkat tantangan (`MENENGAH`, `MENANTANG`, `EKSTREM`), serta membaca syarat kebugaran dan protokol keselamatan sebelum berkonsultasi.
- **US-04 (Formulir Konsultasi Pintar):** *Sebagai calon peserta*, saat memilih wilayah di formulir konsultasi saya ingin pilihan aktivitas otomatis terkurasi hanya untuk wilayah tersebut (dan sebaliknya), dengan tombol untuk melihat pilihan di luar kurasi atau menuliskan aktivitas kustom sendiri.
- **US-05 (Lanjut ke WhatsApp):** *Sebagai peserta yang sudah login*, setelah mengirim formulir konsultasi saya ingin data saya tercatat di sistem dan otomatis diarahkan ke WhatsApp tim NEKAT dengan draf pesan yang sudah terisi rapi.
- **US-06 (Ulasan Nyata):** *Sebagai alumni peserta*, saya ingin memberikan rating bintang dan ulasan memakai nama serta foto profil akun asli saya agar membantu calon petualang lain.
- **US-07 (Manajemen Admin):** *Sebagai admin*, saya ingin memperbarui status *inquiry* (`baru` → `dihubungi` → `deal` / `batal`) dan menambah/mengedit paket wisata baru yang otomatis tampil di katalog, bagian Bentang Alam, serta formulir konsultasi.

---

## 5. Spesifikasi Fitur Fungsional (*Functional Requirements*)

### FR-01 — Navigasi Atas & Pengarah Konsultasi
- **Announcement Bar & Navbar Sticky:** Menampilkan info pembukaan kuota musim petualangan, navigasi *smooth-scroll* antar-seksi, menu akun pengguna, dan tombol CTA utama (`TANYA JADWAL`, `KONSULTASI PETUALANGAN`, serta `KONSULTASI WHATSAPP` di Hero).
- **Perilaku CTA Atas:** Seluruh tombol konsultasi umum di banner atas, navbar, hero, dan footer mengarahkan layar (*smooth scroll*) langsung ke seksi **Formulir Konsultasi Petualangan (`#kontak`)** di bagian bawah agar pengunjung mengisi data terstruktur terlebih dahulu.

### FR-02 — Katalog Paket, Mode "Disukai Pengunjung" & Bukti Sosial
- **18 Paket Lintas 6 Wilayah:** Mencakup Sumatera (3), Jawa (5), Bali & Nusa Tenggara (3), Kalimantan (1), Sulawesi (3), dan Maluku & Papua (3) dengan foto asli yang relevan terhadap aktivitasnya.
- **Mode Tampilan Ganda:**
  - **Disukai Pengunjung (Default):** Menampilkan 6 paket unggulan/terpopuler dengan urutan pemesan tertinggi agar halaman utama ringkas dan fokus pada favorit pengunjung.
  - **Semua Paket:** Menampilkan seluruh koleksi paket lintas 6 wilayah (otomatis aktif saat pengunjung memilih tab *Semua Paket*, menekan tombol *Lihat Semua Paket*, atau menggunakan filter pencarian/kategori/wilayah/kesulitan).
- **Indikator Antusiasme Pemesan (`bookingCount`):** Setiap kartu paket dan modal detail menampilkan lencana antusiasme (mis. `214+ petualang memesan`) yang dihitung dari angka dasar popularitas ditambah jumlah *inquiry* nyata yang masuk ke tabel `inquiries` untuk paket tersebut.
- **Modal Detail Paket:** Menampilkan lokasi, wilayah, tingkat tantangan, durasi, deskripsi lengkap, *highlight*, syarat kebugaran, komponen termasuk & tidak termasuk, persiapan hari-H, protokol keselamatan, catatan operasional, serta panel ulasan peserta.

### FR-03 — Eksplorasi Bentang Alam Dinamis (`DestinationExplorer`)
- Menampilkan 6 kartu wilayah kepulauan Indonesia lengkap dengan karakter medan (*terrain type*) dan deskripsi geografis.
- **Sinkronisasi Otomatis dengan Tabel Paket:** Daftar chip *Aktivitas Menantang* pada setiap kartu wilayah diambil langsung dari paket aktif di wilayah tersebut (`packages.region = destinations.region`). Jika admin menambah atau menghapus paket di `/admin/paket`, daftar aktivitas pada kartu Bentang Alam otomatis bertambah atau berkurang.
- Setiap chip aktivitas dapat diklik untuk langsung membuka modal detail paket terkait, sedangkan tombol *Lihat Paket Wilayah Ini* memfilter katalog paket ke wilayah tersebut.

### FR-04 — Autentikasi Pengguna (Firebase Auth + Sesi Server)
- **Metode Masuk & Daftar:** Mendukung *Google Sign-In* (`signInWithPopup`) dan *Email + Password* melalui Firebase Authentication.
- **Lupa Password:** Pengiriman tautan reset password resmi ke email pengguna melalui `sendPasswordResetEmail` Firebase.
- **Verifikasi Token & Sesi HttpOnly:**
  - Setelah login di browser, client mengirim Firebase ID Token ke `POST /api/auth/session`.
  - Server memverifikasi tanda tangan kriptografi RS256 token terhadap sertifikat publik X.509 resmi Google menggunakan `node:crypto` (kompatibel penuh dengan lingkungan serverless Vercel), melakukan *upsert* profil ke tabel `users` PostgreSQL, lalu menerbitkan cookie sesi `nekat_session` (`HttpOnly`, `SameSite=Lax`, ditandatangani HMAC-SHA256 dengan `AUTH_SECRET`, masa berlaku 7 hari).
  - Hak akses `admin` hanya diberikan apabila `users.role = 'admin'` di PostgreSQL **dan** klaim `email_verified = true` pada token Firebase (mencegah pengambilalihan akses admin lewat pendaftaran email yang belum diverifikasi).

### FR-05 — Formulir Konsultasi Dua Arah & Integrasi WhatsApp
- **Kewajiban Login:** Pengunjung yang belum login tetap dapat melihat formulir, namun saat menekan tombol kirim akan diarahkan ke `/login?callbackUrl=/#kontak`.
- **Kurasi Dua Arah Wilayah (Kiri) ↔ Aktivitas/Paket (Kanan):**
  - **Pilih Wilayah dulu (Kiri):** Dropdown Aktivitas di kanan otomatis hanya menampilkan paket yang berada di wilayah tersebut, dilengkapi tombol **`Lainnya di luar wilayah ini`** untuk membuka seluruh aktivitas lintas pulau, serta opsi **`Aktivitas lainnya di [Wilayah] (tulis sendiri)...`** yang memunculkan kotak input teks bebas.
  - **Pilih Aktivitas dulu (Kanan):** Dropdown Wilayah di kiri otomatis terisi dan terkurasi ke wilayah paket tersebut, dilengkapi tombol **`Lainnya dari aktivitas ini`** bila pengguna ingin berpindah wilayah.
- **Validasi & Penyimpanan:** Validasi dijalankan di sisi client dan diulang di server (`POST /api/inquiries`: nama wajib, nomor WhatsApp 9–15 digit angka, wilayah & aktivitas wajib, peserta 1–100 orang, persetujuan wajib dicentang).
- **Penerusan Langsung ke WhatsApp:** Setelah data tersimpan di tabel `inquiries`, browser langsung membuka `https://wa.me/{WHATSAPP_NUMBER}?text=...` berisi pesan konsultasi terstandarisasi sesuai isian formulir.

### FR-06 — Rating & Ulasan Peserta (Cloud Firestore)
- Ditampilkan di dalam modal detail setiap paket (`ReviewsPanel`) serta dirangkum pada seksi **"Kata Mereka yang Sudah Nekat"** (`TestimonialSection`) di halaman utama untuk ulasan berbintang 4–5.
- **Aturan Integritas Ulasan:**
  - ID dokumen Firestore berformat `{uid}_{packageSlug}` sehingga **1 akun hanya dapat mengirim 1 ulasan per paket** (pengiriman ulang memperbarui ulasan miliknya).
  - Rating wajib bulat 1–5 bintang; komentar wajib 10–500 karakter.
  - Nama penulis dan foto profil diambil langsung dari klaim token akun yang sedang login dan divalidasi oleh `firestore.rules`.
  - Pemilik ulasan dan admin dapat menghapus ulasan.

### FR-07 — Panel Admin (`/admin` & `/admin/paket`)
- **Manajemen Inquiry (`/admin`):**
  - Menampilkan tabel seluruh pengajuan konsultasi terbaru (maks. 200 baris) beserta ringkasan jumlah per status (`Semua`, `baru`, `dihubungi`, `deal`, `batal`).
  - Menyediakan tautan klik-langsung ke nomor WhatsApp pengirim (`wa.me/62...`) dan kontrol pengubah status berbasis Server Action (`updateInquiryStatus`).
- **Manajemen Katalog Paket (`/admin/paket`, `/admin/paket/baru`, `/admin/paket/[id]`):**
  - Tabel ringkasan seluruh paket diurutkan berdasarkan jumlah peminat, disertai status *Unggulan* (`featured`), tingkat kesulitan, jumlah peminat awal, harga mulai, serta tombol *Edit* dan *Hapus*.
  - Formulir tambah/edit paket dengan validasi server menyeluruh (format `slug`, wilayah, kategori, tingkat kesulitan, URL gambar lokal `/` atau `https://`, angka pemesan awal `bookingCount`, urutan tampil, *array* highlight/fasilitas/persiapan/keselamatan, dan checkbox paket unggulan/populer).

---

## 6. Arsitektur Teknis & Alur Sistem

### 6.1 Tumpukan Teknologi (*Tech Stack*)
| Lapisan | Teknologi |
|---|---|
| **Framework & UI** | Next.js 15.5 (App Router), React 19, TypeScript (`.tsx`/`.ts`), Tailwind CSS 4, Lucide Icons |
| **Backend & Sesi** | Next.js Route Handlers (`app/api/**`) + Server Actions (`app/admin/actions.js`), HMAC-SHA256 HttpOnly Cookie |
| **Database Relasional** | PostgreSQL via `pg` Pool — PostgreSQL Lokal (pgAdmin) saat *development*, **Supabase** (Transaction Pooler + SSL + RLS) saat *production* |
| **Autentikasi** | Firebase Authentication (Google OAuth & Email/Password) + Verifikasi RS256 `node:crypto` |
| **Database Ulasan** | Cloud Firestore (`reviews`) dengan keamanan `firestore.rules` |
| **Deployment** | Vercel (terhubung otomatis ke branch `main` GitHub) |

### 6.2 Diagram Arsitektur & Alur Data

```mermaid
flowchart LR
  subgraph Client["Browser (React 19 Client Components)"]
    UI["Landing Page, Filter & Modal"]
    Form["InquiryForm (Kurasi 2 Arah)"]
    AuthUI["AuthForm (Login/Daftar/Reset)"]
    RevUI["ReviewsPanel & Testimonial"]
  end

  subgraph Firebase["Google Firebase"]
    FBAuth["Firebase Authentication"]
    FS["Cloud Firestore (reviews)"]
  end

  subgraph NextServer["Vercel Serverless (Next.js 15 App Router)"]
    SSR["Server Components (/, /login, /admin)"]
    APIAuth["POST /api/auth/session & logout"]
    APIInq["POST /api/inquiries"]
    APIPub["GET /api/packages, categories, destinations..."]
    Actions["Server Actions (CRUD Paket & Status Inquiry)"]
  end

  subgraph Postgres["Supabase PostgreSQL (RLS Aktif)"]
    DB[("Tabel: packages, categories, destinations, faqs, gallery, users, inquiries")]
  end

  WA["WhatsApp Operasional (wa.me/{WHATSAPP_NUMBER})"]

  AuthUI <-->|"Login Google / Email"| FBAuth
  AuthUI -->|"Kirim ID Token (RS256)"| APIAuth
  APIAuth -->|"Upsert user & set cookie HttpOnly"| DB
  RevUI <-->|"Realtime onSnapshot & setDoc"| FS

  SSR -->|"Query katalog & cek sesi"| DB
  APIPub -->|"Baca katalog JSON"| DB
  Form -->|"1. Simpan inquiry (wajib sesi)"| APIInq
  APIInq -->|"INSERT inquiries"| DB
  Form -->|"2. Buka draf pesan"| WA
  Actions -->|"Verifikasi role=admin & mutasi DB"| DB
```

### 6.3 Alur Perjalanan Pengguna (*User Journey*)

```mermaid
sequenceDiagram
  actor U as Pengunjung / Peserta
  participant W as Website NEKAT
  participant F as Firebase Auth
  participant S as Next.js Server + Supabase
  participant WA as WhatsApp Tim NEKAT

  U->>W: Buka beranda (lihat 6 paket Disukai Pengunjung / Bentang Alam)
  U->>W: Klik CTA Konsultasi -> scroll ke Formulir (#kontak)
  U->>W: Pilih Wilayah <-> Aktivitas (kurasi otomatis 2 arah)
  alt Belum login
    W->>U: Arahkan ke /login?callbackUrl=/#kontak
    U->>F: Masuk dengan Google / Email
    F-->>W: Kembalikan Firebase ID Token
    W->>S: POST /api/auth/session (verifikasi RS256 + upsert users)
    S-->>W: Pasang cookie HttpOnly nekat_session
  end
  U->>W: Isi form & klik "Kirim Konsultasi ke WhatsApp"
  W->>S: POST /api/inquiries
  S-->>W: 201 Created (tersimpan dengan status 'baru' + tambah counter pemesan)
  W->>WA: Buka wa.me/{WHATSAPP_NUMBER} dengan rincian konsultasi terformat
```

---

## 7. Model Data (*Database Schema*)

### 7.1 PostgreSQL (Supabase & Lokal)
1. **`categories`**: `id (PK)`, `number`, `name`, `tagline`, `description`, `image_url`, `image_alt`, `featured_destinations`.
2. **`packages`**: `id (PK)`, `slug (UNIQUE)`, `name`, `location`, `region`, `activity_category (FK -> categories.id)`, `difficulty`, `duration`, `price_from`, `price_note`, `short_description`, `long_description`, `highlights (TEXT[])`, `fitness_requirement`, `included_items (TEXT[])`, `excluded_items (TEXT[])`, `preparation (TEXT[])`, `safety_notes (TEXT[])`, `operational_notice`, `image_url`, `image_alt`, `featured (BOOLEAN)`, `booking_count (INTEGER)`, `sort_order (INTEGER)`, `created_at`, `updated_at`.
3. **`destinations`**: `id (PK)`, `name`, `region`, `terrain_type`, `description`, `sample_activities (TEXT[], digantikan secara dinamis oleh query paket per wilayah)`, `image_url`, `image_alt`, `related_package_slug (FK -> packages.slug)`, `sort_order`.
4. **`faqs`**: `id (PK)`, `category`, `question`, `answer`, `sort_order`.
5. **`gallery`**: `id (PK)`, `title`, `location`, `category`, `image_url`, `image_alt`, `aspect`, `caption`, `sort_order`.
6. **`users`**: `id (SERIAL PK)`, `name`, `email (UNIQUE)`, `password_hash`, `image`, `provider ('credentials' | 'google')`, `role ('user' | 'admin')`, `created_at`.
7. **`inquiries`**: `id (SERIAL PK)`, `user_id (FK -> users.id)`, `name`, `whatsapp`, `package_interest`, `destination`, `travel_date`, `participant_count`, `experience_level`, `notes`, `consent`, `status ('baru' | 'dihubungi' | 'deal' | 'batal')`, `created_at`.

### 7.2 Cloud Firestore
- Koleksi **`reviews`** (Document ID: `{userId}_{packageSlug}`):
  `packageSlug`, `rating (1..5)`, `comment (10..500 chars)`, `userId`, `author`, `authorPhoto`, `createdAt (serverTimestamp)`.

---

## 8. Daftar Endpoint API & *Server Actions*

| Jenis | Method / Nama | Path / Lokasi | Akses | Fungsi |
|---|---|---|---|---|
| API | `GET` | `/api/packages` | Publik | Daftar paket (`?category=`, `?difficulty=`, `?featured=`) beserta `bookingCount` |
| API | `GET` | `/api/packages/[slug]` | Publik | Detail satu paket berdasarkan `slug` (404 jika tidak ditemukan) |
| API | `GET` | `/api/categories` | Publik | Daftar 6 kategori aktivitas ekstrem |
| API | `GET` | `/api/destinations` | Publik | Daftar 6 wilayah bentang alam beserta paket aktif per wilayah |
| API | `GET` | `/api/faqs` | Publik | Daftar pertanyaan umum (FAQ) |
| API | `GET` | `/api/gallery` | Publik | Daftar dokumentasi visual galeri |
| API | `POST` | `/api/auth/session` | Publik | Verifikasi ID token Firebase, sinkron tabel `users`, pasang cookie sesi |
| API | `POST` | `/api/auth/logout` | Publik | Hapus cookie sesi `nekat_session` |
| API | `POST` | `/api/inquiries` | User Login | Validasi & simpan formulir konsultasi ke tabel `inquiries` |
| Action | `updateInquiryStatus` | `app/admin/actions.js` | Admin | Ubah status tindak lanjut *inquiry* di `/admin` |
| Action | `createPackage` | `app/admin/actions.js` | Admin | Tambah paket wisata baru & revalidasi beranda |
| Action | `updatePackage` | `app/admin/actions.js` | Admin | Perbarui data paket & angka pemesan awal |
| Action | `deletePackage` | `app/admin/actions.js` | Admin | Hapus paket dari katalog |

---

## 9. Persyaratan Non-Fungsional (*Non-Functional Requirements*)

1. **Keamanan (*Security*):**
   - Seluruh query SQL memakai *parameterized query* (`$1, $2, ...`) untuk mencegah SQL Injection.
   - *Row Level Security (RLS)* diaktifkan pada seluruh tabel `public` di Supabase (`002_supabase_rls.sql`) sehingga Data API publik Supabase tertutup rapat, sementara koneksi server Next.js tetap berjalan aman melalui Transaction Pooler ber-SSL.
   - Cookie sesi berstatus `HttpOnly`, `SameSite=Lax`, `Secure` (di production), dan ditandatangani HMAC-SHA256 dengan `timingSafeEqual`.
   - Validasi tujuan `callbackUrl` pada `/login` menolak URL eksternal untuk mencegah *Open Redirect*.
2. **Kepatuhan Lisensi Aset (*Copyright Compliance*):**
   - Foto aktivitas & bentang alam dari Wikimedia Commons disimpan lokal di `public/images/` dengan pencantuman atribusi pembuat dan lisensi Creative Commons secara transparan di bagian *Kredit foto* pada footer (`config/photo-credits.ts`).
3. **Kinerja & Kompatibilitas:**
   - Gambar dioptimalkan memakai `next/image` dengan ukuran responsif (`sizes`).
   - Query ulasan Firestore diurutkan di sisi client tanpa membutuhkan *composite index* manual.
   - Script `package.json` memanggil `node node_modules/...` langsung agar tahan terhadap karakter khusus (`&`) pada path direktori Windows.

---

## 10. Batasan Lingkup (*Out of Scope* v1.1) & Rencana Pengembangan

### Di Luar Lingkup Saat Ini
- *Payment gateway* / pembayaran instan (sengaja tidak diterapkan karena setiap keberangkatan ekstrem wajib melewati verifikasi kebugaran, cuaca, dan kuota *simaksi* bersama tim operasional).
- Unggah file gambar langsung dari browser pada form `/admin/paket` (saat ini menggunakan path `/images/...` atau URL `https://...`).
- Notifikasi email/WhatsApp webhook otomatis ke admin saat *inquiry* baru masuk.

### Potensi Pengembangan Berikutnya (v1.2+)
- Integrasi penyimpanan objek (Supabase Storage) untuk unggah foto paket langsung di `/admin/paket`.
- Ekspor CSV dan grafik analitik konversi *inquiry* bulanan di dashboard admin.
- Kalender jadwal *open trip* & sisa kuota *real-time* per tanggal keberangkatan.
