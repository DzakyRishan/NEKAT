/**
 * Helper respons untuk route API.
 */
export function ok(data, status = 200) {
  return Response.json({ data }, { status });
}

export function fail(message, status = 400, details) {
  return Response.json({ error: message, ...(details ? { details } : {}) }, { status });
}

/**
 * Bungkus handler supaya error database tidak membocorkan detail ke browser.
 */
export function handle(fn) {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (err) {
      console.error('[API ERROR]', err);
      return fail('Terjadi kesalahan pada server.', 500);
    }
  };
}

/**
 * Kolom SELECT dengan alias camelCase supaya bentuk JSON sama
 * dengan tipe di types/index.ts (frontend tidak perlu diubah banyak).
 */
export const PACKAGE_COLUMNS = `
  id, slug, name, location, region,
  activity_category   AS "activityCategory",
  difficulty, duration,
  price_from          AS "priceFrom",
  price_note          AS "priceNote",
  short_description   AS "shortDescription",
  long_description    AS "longDescription",
  highlights,
  fitness_requirement AS "fitnessRequirement",
  included_items      AS "includedItems",
  excluded_items      AS "excludedItems",
  preparation,
  safety_notes        AS "safetyNotes",
  operational_notice  AS "operationalNotice",
  image_url           AS "imageUrl",
  image_alt           AS "imageAlt",
  featured,
  (COALESCE(booking_count, 0) + (SELECT COUNT(*)::int FROM inquiries i WHERE i.package_interest = packages.name)) AS "bookingCount"
`;
