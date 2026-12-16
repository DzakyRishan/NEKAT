export type DifficultyLevel = 'MENENGAH' | 'MENANTANG' | 'EKSTREM';

export type ActivityCategoryId =
  | 'mountain'
  | 'water'
  | 'air'
  | 'rock'
  | 'offroad'
  | 'ocean';

export type RegionId =
  | 'Sumatera'
  | 'Jawa'
  | 'Bali & Nusa Tenggara'
  | 'Kalimantan'
  | 'Sulawesi'
  | 'Maluku & Papua';

export interface AdventurePackage {
  id: string;
  slug: string;
  name: string;
  location: string;
  region: RegionId;
  activityCategory: ActivityCategoryId;
  difficulty: DifficultyLevel;
  duration?: string;
  priceFrom?: number | null; // Null/undefined means needs confirmation
  priceNote?: string; // e.g. "Harga & jadwal: konfirmasi dengan tim NEKAT"
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  fitnessRequirement?: string;
  includedItems?: string[];
  excludedItems?: string[];
  preparation?: string[];
  safetyNotes: string[];
  operationalNotice?: string; // Disclaimer that operator/schedule must be verified
  imageUrl: string;
  imageAlt: string;
  featured: boolean;
  bookingCount?: number;
}

export interface AdventureCategory {
  id: ActivityCategoryId;
  number: string;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  featuredDestinations: string;
}

export interface IndonesianDestination {
  id: string;
  name: string;
  region: RegionId;
  terrainType: string;
  description: string;
  sampleActivities: string[];
  imageUrl: string;
  imageAlt: string;
  relatedPackageSlug?: string;
}

export interface FAQItemData {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  aspect: 'wide' | 'tall' | 'square';
  caption: string;
}

/** Semua data landing page yang dibaca dari PostgreSQL. */
export interface LandingData {
  packages: AdventurePackage[];
  categories: AdventureCategory[];
  destinations: IndonesianDestination[];
  faqs: FAQItemData[];
  gallery: GalleryItem[];
}

export interface InquiryFormData {
  name: string;
  whatsapp: string;
  packageInterest: string;
  destination: string;
  travelDate?: string;
  participantCount: string;
  experienceLevel?: string;
  notes?: string;
  consent: boolean;
}

/** User yang sedang login (dikirim dari server ke komponen client). */
export interface SessionUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: 'user' | 'admin';
}
