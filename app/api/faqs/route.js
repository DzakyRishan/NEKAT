import { getFaqs } from '@/lib/queries';
import { ok, handle } from '@/lib/api';

export const dynamic = 'force-dynamic';

/** GET /api/faqs */
export const GET = handle(async () => ok(await getFaqs()));
