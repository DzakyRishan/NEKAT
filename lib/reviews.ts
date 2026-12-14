'use client';

import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore';
import { firestore } from '@/lib/firebase';

export interface Review {
  id: string;
  packageSlug: string;
  rating: number;
  comment: string;
  userId: string;
  author: string;
  createdAt: Date | null;
}

/**
 * Pantau ulasan satu paket secara real-time (koleksi `reviews` di Firestore).
 * Mengembalikan fungsi unsubscribe. Dipakai dari komponen client.
 */
export function watchReviews(
  packageSlug: string,
  onData: (reviews: Review[]) => void,
  onError: (err: Error) => void
): () => void {
  if (!firestore) {
    onError(new Error('Firestore belum dikonfigurasi.'));
    return () => {};
  }
  const q = query(
    collection(firestore, 'reviews'),
    where('packageSlug', '==', packageSlug),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(
    q,
    (snap) => {
      const rows: Review[] = snap.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt as Timestamp | null;
        return {
          id: d.id,
          packageSlug: data.packageSlug,
          rating: data.rating,
          comment: data.comment ?? '',
          userId: data.userId,
          author: data.author ?? 'Anonim',
          createdAt: ts ? ts.toDate() : null,
        };
      });
      onData(rows);
    },
    (err) => onError(err)
  );
}

/** Kirim ulasan baru. author & createdAt dipaksa dari akun login + waktu server (sesuai firestore.rules). */
export async function addReview(input: {
  packageSlug: string;
  rating: number;
  comment: string;
  userId: string;
  author: string;
}): Promise<void> {
  if (!firestore) throw new Error('Firestore belum dikonfigurasi.');
  await addDoc(collection(firestore, 'reviews'), {
    packageSlug: input.packageSlug,
    rating: input.rating,
    comment: input.comment.trim().slice(0, 500),
    userId: input.userId,
    author: input.author,
    createdAt: serverTimestamp(),
  });
}

/** Hapus ulasan. Aturan asli (pemilik atau admin) ada di firestore.rules. */
export async function deleteReview(id: string): Promise<void> {
  if (!firestore) throw new Error('Firestore belum dikonfigurasi.');
  await deleteDoc(doc(firestore, 'reviews', id));
}
