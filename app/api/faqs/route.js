import { query } from '@/lib/db';
import { ok, handle } from '@/lib/api';

export const dynamic = 'force-dynamic';

/** GET /api/faqs */
export const GET = handle(async () => {
  const rows = await query(`
    SELECT id, category, question, answer
    FROM faqs
    ORDER BY sort_order`);
  return ok(rows);
});
