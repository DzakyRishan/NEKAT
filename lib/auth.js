import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { query } from '@/lib/db';

export const SESSION_COOKIE_NAME = 'nekat_session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 hari

/**
 * Login NEKAT:
 * 1. Browser login ke Firebase Auth (Google atau email/password) -> dapat ID token.
 * 2. ID token dikirim ke POST /api/auth/session, diverifikasi di server (lib/firebase-admin.ts).
 * 3. Akun disinkronkan ke tabel `users` PostgreSQL (role admin dibaca dari sini).
 * 4. Server menyimpan sesi di cookie HttpOnly bertanda tangan HMAC-SHA256 (AUTH_SECRET).
 */
export const firebaseEnabled = Boolean(
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
);

function getSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error('AUTH_SECRET belum dikonfigurasi di .env.local');
  }
  return secret;
}

/** Buat token sesi bertanda tangan untuk user id PostgreSQL. */
export function createSessionToken(userId, emailVerified = false) {
  const payload = {
    uid: String(userId),
    verified: emailVerified === true,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

/** Verifikasi tanda tangan dan masa berlaku token sesi. */
export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  let secret;
  try {
    secret = getSecret();
  } catch {
    return null;
  }

  const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload?.uid || typeof payload.exp !== 'number') return null;
    if (payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return { uid: String(payload.uid), verified: payload.verified === true };
  } catch {
    return null;
  }
}

/** Ambil sesi user aktif dari cookie + PostgreSQL (selalu cek role terbaru dari DB). */
export async function auth() {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const verified = verifySessionToken(rawToken);
  if (!verified) return null;

  const rows = await query(
    'SELECT id, name, email, image, role FROM users WHERE id = $1',
    [verified.uid]
  );
  const user = rows[0];
  if (!user) return null;

  // Admin hanya berlaku untuk email yang sudah terverifikasi (mis. login Google).
  const role = user.role === 'admin' && verified.verified ? 'admin' : 'user';

  return {
    user: {
      id: String(user.id),
      name: user.name ?? '',
      email: user.email ?? '',
      image: user.image ?? null,
      role,
    },
  };
}

/** Data user yang aman dikirim ke komponen client. */
export async function getCurrentUser() {
  const session = await auth();
  if (!session?.user?.id) return null;
  const { id, name, email, image, role } = session.user;
  return { id, name: name ?? '', email: email ?? '', image: image ?? null, role: role ?? 'user' };
}
