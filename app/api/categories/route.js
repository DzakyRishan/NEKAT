import { query } from '@/lib/db';
import { ok, handle } from '@/lib/api';

export const dynamic = 'force-dynamic';

/** GET /api/categories */
export const GET = handle(async () => {
  const rows = await query(`
    SELECT id, number, name, tagline, description,
           image_url             AS "imageUrl",
           image_alt             AS "imageAlt",
           featured_destinations AS "featuredDestinations"
    FROM categories
    ORDER BY number`);
  return ok(rows);
});
