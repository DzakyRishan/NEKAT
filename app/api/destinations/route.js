import { query } from '@/lib/db';
import { ok, handle } from '@/lib/api';

export const dynamic = 'force-dynamic';

/** GET /api/destinations */
export const GET = handle(async () => {
  const rows = await query(`
    SELECT id, name, region,
           terrain_type         AS "terrainType",
           description,
           sample_activities    AS "sampleActivities",
           image_url            AS "imageUrl",
           image_alt            AS "imageAlt",
           related_package_slug AS "relatedPackageSlug"
    FROM destinations
    ORDER BY sort_order, name`);
  return ok(rows);
});
