import bcrypt from 'bcryptjs';
import { query } from '@/lib/db';
import { ok, fail, handle } from '@/lib/api';

export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * POST /api/register
 * Daftar akun baru dengan email + password. Setelah berhasil, frontend
 * langsung login lewat Auth.js (provider "credentials").
 */
export const POST = handle(async (request) => {
  let body;
  try {
    body = await request.json();
  } catch {
    return fail('Body harus berupa JSON.');
  }

  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 100) : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 200) : '';
  const password = typeof body.password === 'string' ? body.password : '';

  const errors = {};
  if (!name) errors.name = 'Nama wajib diisi.';
  if (!EMAIL_RE.test(email)) errors.email = 'Format email tidak valid.';
  // bcrypt hanya membaca 72 byte pertama, jadi batasi panjangnya.
  if (password.length < 8) errors.password = 'Password minimal 8 karakter.';
  else if (password.length > 72) errors.password = 'Password maksimal 72 karakter.';
  if (Object.keys(errors).length > 0) return fail('Data pendaftaran tidak valid.', 422, errors);

  const hash = await bcrypt.hash(password, 10);
  const rows = await query(
    `INSERT INTO users (name, email, password_hash, provider)
     VALUES ($1, $2, $3, 'credentials')
     ON CONFLICT (email) DO NOTHING
     RETURNING id`,
    [name, email, hash]
  );

  if (rows.length === 0) {
    return fail('Email sudah terdaftar. Silakan masuk.', 409, { email: 'Email sudah terdaftar.' });
  }

  return ok({ id: rows[0].id }, 201);
});
