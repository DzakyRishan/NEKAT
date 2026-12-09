import { NekatLandingPage } from '@/components/NekatLandingPage';
import {
  getPackages,
  getCategories,
  getDestinations,
  getFaqs,
  getGallery,
} from '@/lib/queries';
import { getCurrentUser } from '@/lib/auth';
import type { LandingData, SessionUser } from '@/types';

// Baca database setiap request, supaya perubahan di pgAdmin langsung tampil.
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  // Server component: query langsung ke PostgreSQL, password DB tidak pernah sampai ke browser.
  const [packages, categories, destinations, faqs, gallery, user] = await Promise.all([
    getPackages(),
    getCategories(),
    getDestinations(),
    getFaqs(),
    getGallery(),
    getCurrentUser(),
  ]);

  const data = { packages, categories, destinations, faqs, gallery } as LandingData;

  return <NekatLandingPage data={data} user={user as SessionUser | null} />;
}
