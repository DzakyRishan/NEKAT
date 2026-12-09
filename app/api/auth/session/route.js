import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { fail, handle } from '@/lib/api';
import { verifyFirebaseIdToken } from '@/lib/firebase-admin';
import { createSessionToken, SESSION_COOKIE_NAME, SESSION_MAX_AGE } from '@/lib/auth';

export const dynamic = 'force-dynamic';

/**
 * POST /api/auth/session
 * Menerima Firebase ID token dari client, memverifikasi token,
 * menyinkronkan user ke tabel `users` PostgreSQL, lalu membuat cookie sesi HttpOnly.
 */
export const POST = handle(async (request) => {
  let body;
  try {
    body = await request.json();
  } catch {
    return fail('Body harus berupa JSON.');
  }

  const idToken = typeof body?.idToken === 'string' ? body.idToken.trim() : '';
  if (!idToken) {
    return fail('Token Firebase tidak ditemukan.', 400);
  }

  let decoded;
  try {
    decoded = await verifyFirebaseIdToken(idToken);
  } catch (err) {
    console.error('[FIREBASE AUTH VERIFY ERROR]', err);
    return fail('Sesi Firebase tidak valid atau sudah kedaluwarsa.', 401);
  }

  const email = typeof decoded.email === 'string' ? decoded.email.trim().toLowerCase() : '';
  if (!email) {
    return fail('Akun Firebase tidak memiliki alamat email.', 400);
  }

  const signInProvider = decoded.firebase?.sign_in_provider;
  if (signInProvider === 'google.com' && decoded.email_verified === false) {
    return fail('Email Google belum terverifikasi.', 403);
  }

  // Tabel `users` mengizinkan provider 'credentials' atau 'google'.
  const provider = signInProvider === 'google.com' ? 'google' : 'credentials';
  const bodyName = typeof body?.name === 'string' ? body.name.trim().slice(0, 100) : '';
  const tokenName = typeof decoded.name === 'string' ? decoded.name.trim().slice(0, 100) : '';
  const displayName = bodyName || tokenName || email.split('@')[0];
  const picture = typeof decoded.picture === 'string' ? decoded.picture : null;

  const rows = await query(
    `INSERT INTO users (name, email, image, provider)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO UPDATE SET
       name = CASE WHEN users.name = '' THEN EXCLUDED.name ELSE users.name END,
       image = COALESCE(EXCLUDED.image, users.image)
     RETURNING id, name, email, image, role`,
    [displayName, email, picture, provider]
  );

  const user = rows[0];
  const emailVerified = decoded.email_verified === true;
  const sessionToken = createSessionToken(user.id, emailVerified);
  const role = user.role === 'admin' && emailVerified ? 'admin' : 'user';

  const response = NextResponse.json(
    {
      data: {
        user: {
          id: String(user.id),
          name: user.name ?? '',
          email: user.email ?? '',
          image: user.image ?? null,
          role,
        },
      },
    },
    { status: 200 }
  );

  response.cookies.set(SESSION_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: SESSION_MAX_AGE,
  });

  return response;
});
