import { query } from '@/lib/db';
import { PACKAGE_COLUMNS } from '@/lib/api';

/**
 * Query baca data untuk halaman (server component) dan route API.
 * Alias camelCase menyamakan bentuk data dengan types/index.ts.
 */

export function getPackages() {
  return query(`SELECT ${PACKAGE_COLUMNS} FROM packages ORDER BY booking_count DESC, sort_order, name`);
}

export function getCategories() {
  return query(`
    SELECT id, number, name, tagline, description,
           image_url             AS "imageUrl",
           image_alt             AS "imageAlt",
           featured_destinations AS "featuredDestinations"
    FROM categories
    ORDER BY number`);
}

export function getDestinations() {
  return query(`
    SELECT id, name, region,
           terrain_type         AS "terrainType",
           description,
           COALESCE(
             (SELECT ARRAY_AGG(p.name ORDER BY p.booking_count DESC, p.sort_order, p.name)
                FROM packages p
               WHERE p.region = destinations.region),
             '{}'::text[]
           )                    AS "sampleActivities",
           image_url            AS "imageUrl",
           image_alt            AS "imageAlt",
           related_package_slug AS "relatedPackageSlug"
    FROM destinations
    ORDER BY sort_order, name`);
}

export function getFaqs() {
  return query(`
    SELECT id, category, question, answer
    FROM faqs
    ORDER BY sort_order`);
}

export function getGallery() {
  return query(`
    SELECT id, title, location, category,
           image_url AS "imageUrl",
           image_alt AS "imageAlt",
           aspect, caption
    FROM gallery
    ORDER BY sort_order`);
}
