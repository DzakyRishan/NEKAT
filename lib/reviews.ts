'use client';

import {
  collection,
  query,
  where,
  onSnapshot,
  setDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  type Timestamp,
  type QuerySnapshot,
  type DocumentData,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { firestore } from '@/lib/firebase';

export const COMMENT_MIN = 10;
export const COMMENT_MAX = 500;

export interface Review {
  id: string;
  packageSlug: string;
  rating: number;
  comment: string;
  userId: string;
  author: string;
  authorPhoto: string | null;
  createdAt: Date | null;
}

/** ID dokumen = UID akun + slug paket, jadi 1 akun hanya punya 1 ulasan per paket. */
export function reviewDocId(userId: string, packageSlug: string): string {
  return `${userId}_${packageSlug}`;
}

function toReviews(snap: QuerySnapshot<DocumentData>): Review[] {
  return snap.docs
    .map((d) => {
      const data = d.data();
      const ts = data.createdAt as Timestamp | null;
      return {
        id: d.id,
        packageSlug: data.packageSlug,
        rating: data.rating,
        comment: data.comment ?? '',
        userId: data.userId,
        author: data.author ?? 'Pengguna NEKAT',
        authorPhoto: data.authorPhoto ?? null,
        // Ulasan yang baru dikirim belum punya waktu server: anggap paling baru.
        createdAt: ts ? ts.toDate() : new Date(),
      };
    })
    // Diurutkan di browser (terbaru dulu), supaya Firestore tidak butuh composite index.
    .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
}

/** Pantau ulasan satu paket secara real-time. Mengembalikan fungsi unsubscribe. */
export function watchReviews(
  packageSlug: string,
  onData: (reviews: Review[]) => void,
  onError: (err: Error) => void
): () => void {
  if (!firestore) {
    onError(new Error('Firestore belum dikonfigurasi.'));
    return () => {};
  }
  const q = query(collection(firestore, 'reviews'), where('packageSlug', '==', packageSlug));
  return onSnapshot(q, (snap) => onData(toReviews(snap)), onError);
}

/** Pantau ulasan bagus (bintang 4-5) dari semua paket, untuk blok ulasan di halaman utama. */
export function watchTopReviews(
  onData: (reviews: Review[]) => void,
  onError: (err: Error) => void
): () => void {
  if (!firestore) {
    onError(new Error('Firestore belum dikonfigurasi.'));
    return () => {};
  }
  const q = query(collection(firestore, 'reviews'), where('rating', '>=', 4));
  return onSnapshot(q, (snap) => onData(toReviews(snap)), onError);
}

/**
 * Kirim ulasan. Nama & foto diambil dari token akun yang login (bukan diketik),
 * dan waktu dari server. firestore.rules menolak data yang tidak cocok.
 */
export async function addReview(
  user: User,
  input: { packageSlug: string; rating: number; comment: string }
): Promise<void> {
  if (!firestore) throw new Error('Firestore belum dikonfigurasi.');

  // Ambil token terbaru supaya nama di token sama dengan yang dicek rules.
  const token = await user.getIdTokenResult(true);
  const author = (token.claims.name as string | undefined) || user.email || 'Pengguna NEKAT';
  const authorPhoto = (token.claims.picture as string | undefined) ?? null;

  await setDoc(doc(firestore, 'reviews', reviewDocId(user.uid, input.packageSlug)), {
    packageSlug: input.packageSlug,
    rating: input.rating,
    comment: input.comment.trim().slice(0, COMMENT_MAX),
    userId: user.uid,
    author,
    authorPhoto,
    createdAt: serverTimestamp(),
  });
}

/** Hapus ulasan. Hanya pemilik atau admin (dijaga firestore.rules). */
export async function deleteReview(id: string): Promise<void> {
  if (!firestore) throw new Error('Firestore belum dikonfigurasi.');
  await deleteDoc(doc(firestore, 'reviews', id));
}
