import { query } from '@/lib/db';
import { ok, fail, handle, PACKAGE_COLUMNS } from '@/lib/api';

export const dynamic = 'force-dynamic';

const DIFFICULTIES = ['MENENGAH', 'MENANTANG', 'EKSTREM'];

/**
 * GET /api/packages
 * Filter opsional: ?category=mountain&difficulty=EKSTREM&featured=true
 */
export const GET = handle(async (request) => {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const difficulty = searchParams.get('difficulty');
  const featured = searchParams.get('featured');

  const where = [];
  const params = [];

  if (category) {
    params.push(category);
    where.push(`activity_category = $${params.length}`);
  }
  if (difficulty) {
    const d = difficulty.toUpperCase();
    if (!DIFFICULTIES.includes(d)) {
      return fail(`difficulty harus salah satu dari: ${DIFFICULTIES.join(', ')}`);
    }
    params.push(d);
    where.push(`difficulty = $${params.length}`);
  }
  if (featured === 'true' || featured === 'false') {
    params.push(featured === 'true');
    where.push(`featured = $${params.length}`);
  }

  const sql = `
    SELECT ${PACKAGE_COLUMNS}
    FROM packages
    ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
    ORDER BY sort_order, name`;

  return ok(await query(sql, params));
});
