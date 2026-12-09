import { initializeApp, getApps, getApp } from 'firebase-admin/app';
import { getAuth, type DecodedIdToken } from 'firebase-admin/auth';

function getAdminApp() {
  if (getApps().length > 0) return getApp();

  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
  if (!projectId) {
    throw new Error('NEXT_PUBLIC_FIREBASE_PROJECT_ID belum dikonfigurasi.');
  }

  return initializeApp({ projectId });
}

/** Verifikasi Firebase ID token dari client menggunakan kunci publik Google. */
export async function verifyFirebaseIdToken(idToken: string): Promise<DecodedIdToken> {
  const adminAuth = getAuth(getAdminApp());
  return adminAuth.verifyIdToken(idToken);
}
