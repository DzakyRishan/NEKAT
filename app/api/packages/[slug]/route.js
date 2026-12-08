import { query } from '@/lib/db';
import { ok, fail, handle, PACKAGE_COLUMNS } from '@/lib/api';

export const dynamic = 'force-dynamic';

/**
 * GET /api/packages/:slug
 * Contoh: /api/packages/pendakian-gunung-rinjani
 */
export const GET = handle(async (_request, { params }) => {
  const { slug } = await params; // Next.js 15: params berupa Promise

  const rows = await query(`SELECT ${PACKAGE_COLUMNS} FROM packages WHERE slug = $1`, [slug]);
  if (rows.length === 0) {
    return fail('Paket tidak ditemukan.', 404);
  }
  return ok(rows[0]);
});
