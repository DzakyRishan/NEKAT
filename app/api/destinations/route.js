import { getDestinations } from '@/lib/queries';
import { ok, handle } from '@/lib/api';

export const dynamic = 'force-dynamic';

/** GET /api/destinations */
export const GET = handle(async () => ok(await getDestinations()));
