'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { query } from '@/lib/db';
import { auth } from '@/lib/auth';

const STATUSES = ['baru', 'dihubungi', 'deal', 'batal'];
const REGIONS = ['Sumatera', 'Jawa', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku & Papua'];
const DIFFICULTIES = ['MENENGAH', 'MENANTANG', 'EKSTREM'];

/** Pastikan pemanggil adalah admin. Dipakai semua action di bawah. */
async function requireAdmin() {
  const session = await auth();
  if (session?.user?.role !== 'admin') throw new Error('Tidak diizinkan.');
  return session;
}

/** Ubah status inquiry. Dicek ulang di server: hanya admin yang boleh. */
export async function updateInquiryStatus(formData) {
  await requireAdmin();

  const id = Number(formData.get('id'));
  const status = String(formData.get('status'));
  if (!Number.isInteger(id) || !STATUSES.includes(status)) throw new Error('Data tidak valid.');

  await query('UPDATE inquiries SET status = $1 WHERE id = $2', [status, id]);
  revalidatePath('/admin');
}

// =====================================================================
// CRUD Paket petualangan
// =====================================================================

/** Error validasi yang pesannya boleh ditampilkan ke admin. */
class FormError extends Error {}

/** Satu item per baris -> ['a','b','c']. Baris kosong dibuang. */
function toArray(value) {
  return String(value ?? '')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function text(formData, key) {
  return String(formData.get(key) ?? '').trim();
}

/** Baca & validasi field paket dari form. Lempar FormError kalau ada yang salah. */
async function readPackageForm(formData) {
  const p = {
    slug: text(formData, 'slug').toLowerCase(),
    name: text(formData, 'name'),
    location: text(formData, 'location'),
    region: text(formData, 'region'),
    activityCategory: text(formData, 'activityCategory'),
    difficulty: text(formData, 'difficulty'),
    duration: text(formData, 'duration') || null,
    priceNote: text(formData, 'priceNote') || null,
    shortDescription: text(formData, 'shortDescription'),
    longDescription: text(formData, 'longDescription'),
    highlights: toArray(formData.get('highlights')),
    fitnessRequirement: text(formData, 'fitnessRequirement') || null,
    includedItems: toArray(formData.get('includedItems')),
    excludedItems: toArray(formData.get('excludedItems')),
    preparation: toArray(formData.get('preparation')),
    safetyNotes: toArray(formData.get('safetyNotes')),
    operationalNotice: text(formData, 'operationalNotice') || null,
    imageUrl: text(formData, 'imageUrl'),
    imageAlt: text(formData, 'imageAlt'),
    featured: formData.get('featured') === 'on',
    bookingCount: Math.max(0, Number.parseInt(text(formData, 'bookingCount'), 10) || 45),
    sortOrder: Number.parseInt(text(formData, 'sortOrder'), 10) || 0,
    priceFrom: null,
  };

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) {
    throw new FormError('Slug wajib huruf kecil, angka, dan tanda hubung (contoh: pendakian-gunung-rinjani).');
  }
  if (!p.name || !p.location || !p.shortDescription || !p.longDescription || !p.imageUrl || !p.imageAlt) {
    throw new FormError('Nama, lokasi, deskripsi singkat & lengkap, URL gambar, dan alt gambar wajib diisi.');
  }
  if (!/^(\/|https:\/\/)/.test(p.imageUrl)) {
    throw new FormError('URL gambar harus diawali "/" (file di public) atau "https://".');
  }
  if (!REGIONS.includes(p.region)) throw new FormError('Wilayah tidak valid.');
  if (!DIFFICULTIES.includes(p.difficulty)) throw new FormError('Tingkat kesulitan tidak valid.');

  const cat = await query('SELECT 1 FROM categories WHERE id = $1', [p.activityCategory]);
  if (cat.length === 0) throw new FormError('Kategori aktivitas tidak valid.');

  const priceRaw = text(formData, 'priceFrom');
  if (priceRaw !== '') {
    const price = Number(priceRaw);
    if (!Number.isInteger(price) || price < 0) {
      throw new FormError('Harga mulai harus angka bulat >= 0, atau kosongkan jika perlu konfirmasi.');
    }
    p.priceFrom = price;
  }

  return p;
}

/** Nilai kolom dalam urutan $2..$23 (sama untuk INSERT dan UPDATE). */
function packageValues(p) {
  return [
    p.name, p.location, p.region, p.activityCategory, p.difficulty, p.duration,
    p.priceFrom, p.priceNote, p.shortDescription, p.longDescription, p.highlights,
    p.fitnessRequirement, p.includedItems, p.excludedItems, p.preparation, p.safetyNotes,
    p.operationalNotice, p.imageUrl, p.imageAlt, p.featured, p.bookingCount, p.sortOrder,
  ];
}

function backWithError(path, err) {
  if (!(err instanceof FormError)) throw err; // error tak terduga -> biarkan Next.js menanganinya
  redirect(`${path}${path.includes('?') ? '&' : '?'}error=${encodeURIComponent(err.message)}`);
}

function refreshPages() {
  revalidatePath('/admin/paket');
  revalidatePath('/');
}

/** Tambah paket baru. id = slug. */
export async function createPackage(formData) {
  await requireAdmin();

  try {
    const p = await readPackageForm(formData);
    const dup = await query('SELECT 1 FROM packages WHERE slug = $1 OR id = $1', [p.slug]);
    if (dup.length > 0) throw new FormError(`Slug "${p.slug}" sudah dipakai paket lain.`);

    await query(
      `INSERT INTO packages (
         id, slug, name, location, region, activity_category, difficulty, duration,
         price_from, price_note, short_description, long_description, highlights,
         fitness_requirement, included_items, excluded_items, preparation, safety_notes,
         operational_notice, image_url, image_alt, featured, booking_count, sort_order
       ) VALUES (
         $1, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23
       )`,
      [p.slug, ...packageValues(p)]
    );
  } catch (err) {
    backWithError('/admin/paket/baru', err);
  }

  refreshPages();
  redirect('/admin/paket?ok=tambah');
}

/** Ubah paket yang ada. Slug tidak diubah supaya relasi destinasi & ulasan Firestore tetap nyambung. */
export async function updatePackage(formData) {
  await requireAdmin();
  const id = text(formData, 'id');
  if (!id) throw new Error('ID paket tidak ada.');

  try {
    const p = await readPackageForm(formData);
    const rows = await query(
      `UPDATE packages SET
         name = $2, location = $3, region = $4, activity_category = $5, difficulty = $6,
         duration = $7, price_from = $8, price_note = $9, short_description = $10,
         long_description = $11, highlights = $12, fitness_requirement = $13,
         included_items = $14, excluded_items = $15, preparation = $16, safety_notes = $17,
         operational_notice = $18, image_url = $19, image_alt = $20, featured = $21,
         booking_count = $22, sort_order = $23, updated_at = NOW()
       WHERE id = $1
       RETURNING id`,
      [id, ...packageValues(p)]
    );
    if (rows.length === 0) throw new FormError('Paket tidak ditemukan.');
  } catch (err) {
    backWithError(`/admin/paket/${encodeURIComponent(id)}`, err);
  }

  refreshPages();
  redirect('/admin/paket?ok=simpan');
}

/** Hapus paket. Destinasi yang menautkan paket ini otomatis jadi NULL (ON DELETE SET NULL). */
export async function deletePackage(formData) {
  await requireAdmin();
  const id = text(formData, 'id');
  if (!id) throw new Error('ID paket tidak ada.');

  await query('DELETE FROM packages WHERE id = $1', [id]);

  refreshPages();
  redirect('/admin/paket?ok=hapus');
}
