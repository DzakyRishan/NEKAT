import { getCategories } from '@/lib/queries';
import { ok, handle } from '@/lib/api';

export const dynamic = 'force-dynamic';

/** GET /api/categories */
export const GET = handle(async () => ok(await getCategories()));
