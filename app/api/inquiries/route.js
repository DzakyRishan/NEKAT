import { query } from '@/lib/db';
import { ok, fail, handle } from '@/lib/api';
import { auth } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const str = (v, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/**
 * POST /api/inquiries
 * Menyimpan formulir konsultasi. Wajib login; inquiry dicatat dengan user_id pengirim.
 * Aturan validasi sama dengan InquiryForm.tsx.
 *
 * Sengaja TIDAK ada GET di sini: daftar inquiry berisi nama & nomor WhatsApp
 * pengunjung, jadi hanya ditampilkan di halaman /admin (khusus role admin).
 */
export const POST = handle(async (request) => {
  const session = await auth();
  if (!session?.user?.id) {
    return fail('Silakan masuk dulu untuk mengirim formulir konsultasi.', 401);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return fail('Body harus berupa JSON.');
  }

  const data = {
    name: str(body.name, 100),
    whatsapp: str(body.whatsapp, 20).replace(/[^0-9]/g, ''),
    packageInterest: str(body.packageInterest, 200),
    destination: str(body.destination, 200),
    travelDate: str(body.travelDate, 100) || null,
    participantCount: parseInt(body.participantCount, 10),
    experienceLevel: str(body.experienceLevel, 50) || null,
    notes: str(body.notes, 2000) || null,
    consent: body.consent === true,
  };

  const errors = {};
  if (!data.name) errors.name = 'Nama lengkap wajib diisi.';
  if (!data.whatsapp) errors.whatsapp = 'Nomor WhatsApp wajib diisi.';
  else if (data.whatsapp.length < 9 || data.whatsapp.length > 15)
    errors.whatsapp = 'Nomor WhatsApp tidak valid (harus 9 - 15 digit angka).';
  if (!data.packageInterest) errors.packageInterest = 'Pilih aktivitas atau paket yang diminati.';
  if (!data.destination) errors.destination = 'Pilih destinasi rencana perjalanan.';
  if (Number.isNaN(data.participantCount) || data.participantCount < 1 || data.participantCount > 100)
    errors.participantCount = 'Jumlah peserta harus 1 - 100 orang.';
  if (!data.consent) errors.consent = 'Harap setujui untuk dihubungi oleh tim NEKAT.';

  if (Object.keys(errors).length > 0) {
    return fail('Data formulir tidak valid.', 422, errors);
  }

  const rows = await query(
    `INSERT INTO inquiries
       (user_id, name, whatsapp, package_interest, destination, travel_date,
        participant_count, experience_level, notes, consent)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     RETURNING id, created_at AS "createdAt"`,
    [
      Number(session.user.id),
      data.name,
      data.whatsapp,
      data.packageInterest,
      data.destination,
      data.travelDate,
      data.participantCount,
      data.experienceLevel,
      data.notes,
      data.consent,
    ]
  );

  return ok(rows[0], 201);
});
