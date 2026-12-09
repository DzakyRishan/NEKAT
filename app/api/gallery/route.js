import { getGallery } from '@/lib/queries';
import { ok, handle } from '@/lib/api';

export const dynamic = 'force-dynamic';

/** GET /api/gallery */
export const GET = handle(async () => ok(await getGallery()));
