import { Pool } from 'pg';

/**
 * Koneksi ke PostgreSQL lokal (pgAdmin).
 * Atur DATABASE_URL di file .env.local, contoh:
 *   DATABASE_URL=postgresql://postgres:password@localhost:5432/nekat
 *
 * Pool disimpan di globalThis supaya hot reload `next dev` tidak
 * membuat koneksi baru terus-menerus.
 */
const globalForDb = globalThis;

export const pool =
  globalForDb.__nekatPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
  });

if (process.env.NODE_ENV !== 'production') {
  globalForDb.__nekatPool = pool;
}

/**
 * Jalankan query dengan parameter ($1, $2, ...). Jangan pernah
 * menggabungkan input user langsung ke string SQL.
 */
export async function query(text, params = []) {
  const result = await pool.query(text, params);
  return result.rows;
}
