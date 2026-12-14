import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

export const firebaseEnabled = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId
);

/** Instance Firebase client app (null jika env Firebase belum diisi). */
export const firebaseApp: FirebaseApp | null = firebaseEnabled
  ? getApps().length > 0
    ? getApp()
    : initializeApp(firebaseConfig)
  : null;

/** Instance Firebase Auth untuk login Google & Email/Password di browser. */
export const firebaseAuth: Auth | null = firebaseApp ? getAuth(firebaseApp) : null;

/** Cloud Firestore untuk menyimpan ulasan/rating paket (koleksi `reviews`). */
export const firestore: Firestore | null = firebaseApp ? getFirestore(firebaseApp) : null;

/** UID akun admin NEKAT. Dipakai untuk menampilkan tombol hapus; aturan asli ada di firestore.rules. */
export const ADMIN_UID = '4UzKWCP6SIgZsh3Tu1R6PPb0KvH2';

/** Inisialisasi Firebase Analytics hanya di browser yang mendukung. */
export async function initFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === 'undefined' || !firebaseApp || !firebaseConfig.measurementId) {
    return null;
  }
  const supported = await isSupported().catch(() => false);
  return supported ? getAnalytics(firebaseApp) : null;
}
