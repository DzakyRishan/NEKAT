import crypto from 'node:crypto';

const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

export interface FirebaseDecodedIdToken {
  uid: string;
  sub: string;
  aud: string;
  iss: string;
  exp: number;
  iat: number;
  auth_time?: number;
  email?: string;
  email_verified?: boolean;
  name?: string;
  picture?: string;
  firebase?: {
    sign_in_provider?: string;
    identities?: Record<string, unknown>;
  };
}

let cachedCerts: Record<string, string> | null = null;
let certsExpireAt = 0;

async function getGooglePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (!forceRefresh && cachedCerts && now < certsExpireAt) {
    return cachedCerts;
  }

  const res = await fetch(GOOGLE_CERTS_URL, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Gagal mengambil sertifikat publik Google (HTTP ${res.status}).`);
  }

  const cacheControl = res.headers.get('cache-control') ?? '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const maxAgeMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 3600 * 1000;

  const certs = (await res.json()) as Record<string, string>;
  cachedCerts = certs;
  certsExpireAt = now + maxAgeMs;
  return certs;
}

/**
 * Verifikasi Firebase Auth ID token (RS256) langsung memakai `node:crypto`
 * dan sertifikat publik X.509 Google sesuai spesifikasi resmi Firebase,
 * tanpa ketergantungan native/WASM `firebase-admin` di serverless Vercel.
 */
export async function verifyFirebaseIdToken(idToken: string): Promise<FirebaseDecodedIdToken> {
  const projectId =
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
  if (!projectId) {
    throw new Error('NEXT_PUBLIC_FIREBASE_PROJECT_ID belum dikonfigurasi.');
  }

  const parts = idToken.split('.');
  if (parts.length !== 3) {
    throw new Error('Format JWT Firebase tidak valid.');
  }

  const [headerB64, payloadB64, signatureB64] = parts;

  let header: { alg?: string; kid?: string };
  let payload: FirebaseDecodedIdToken;
  try {
    header = JSON.parse(Buffer.from(headerB64, 'base64url').toString('utf8'));
    payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
  } catch {
    throw new Error('Header atau payload JWT tidak dapat dibaca.');
  }

  if (header.alg !== 'RS256' || !header.kid) {
    throw new Error('Algoritma atau key ID token Firebase tidak valid.');
  }

  let certs = await getGooglePublicCerts(false);
  let certPem = certs[header.kid];
  if (!certPem) {
    certs = await getGooglePublicCerts(true);
    certPem = certs[header.kid];
  }
  if (!certPem) {
    throw new Error('Sertifikat publik untuk token Firebase tidak ditemukan.');
  }

  const publicKey = crypto.createPublicKey(certPem);
  const signedContent = Buffer.from(`${headerB64}.${payloadB64}`, 'utf8');
  const signature = Buffer.from(signatureB64, 'base64url');

  const signatureValid = crypto.verify('RSA-SHA256', signedContent, publicKey, signature);
  if (!signatureValid) {
    throw new Error('Tanda tangan token Firebase tidak valid.');
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const expectedIssuer = `https://securetoken.google.com/${projectId}`;

  if (payload.aud !== projectId) {
    throw new Error('Audience token Firebase tidak cocok dengan projectId.');
  }
  if (payload.iss !== expectedIssuer) {
    throw new Error('Issuer token Firebase tidak cocok.');
  }
  if (typeof payload.sub !== 'string' || !payload.sub || payload.sub.length > 128) {
    throw new Error('Subject (uid) token Firebase tidak valid.');
  }
  if (typeof payload.exp !== 'number' || payload.exp <= nowSec - 5) {
    throw new Error('Token Firebase sudah kedaluwarsa.');
  }
  if (typeof payload.iat !== 'number' || payload.iat > nowSec + 60) {
    throw new Error('Waktu terbit token Firebase tidak valid.');
  }
  if (payload.auth_time !== undefined && (typeof payload.auth_time !== 'number' || payload.auth_time > nowSec + 60)) {
    throw new Error('Waktu autentikasi token Firebase tidak valid.');
  }

  return { ...payload, uid: payload.sub };
}
