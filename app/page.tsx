import { NekatLandingPage } from '@/components/NekatLandingPage';
import {
  getPackages,
  getCategories,
  getDestinations,
  getFaqs,
  getGallery,
} from '@/lib/queries';
import type { LandingData } from '@/types';

// Baca database setiap request, supaya perubahan di pgAdmin langsung tampil.
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  // Server component: query langsung ke PostgreSQL, password DB tidak pernah sampai ke browser.
  const [packages, categories, destinations, faqs, gallery] = await Promise.all([
    getPackages(),
    getCategories(),
    getDestinations(),
    getFaqs(),
    getGallery(),
  ]);

  const data = { packages, categories, destinations, faqs, gallery } as LandingData;

  return <NekatLandingPage data={data} />;
}
