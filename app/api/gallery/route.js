import { query } from '@/lib/db';
import { ok, handle } from '@/lib/api';

export const dynamic = 'force-dynamic';

/** GET /api/gallery */
export const GET = handle(async () => {
  const rows = await query(`
    SELECT id, title, location, category,
           image_url AS "imageUrl",
           image_alt AS "imageAlt",
           aspect, caption
    FROM gallery
    ORDER BY sort_order`);
  return ok(rows);
});
