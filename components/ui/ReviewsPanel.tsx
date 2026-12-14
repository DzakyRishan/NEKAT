'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { firebaseAuth, firebaseEnabled, ADMIN_UID } from '@/lib/firebase';
import { watchReviews, addReview, deleteReview, type Review } from '@/lib/reviews';
import { StarRating } from './StarRating';
import { Button } from './Button';
import { MessageSquare, Trash2, AlertCircle, LogIn } from 'lucide-react';

interface ReviewsPanelProps {
  packageSlug: string;
  packageName: string;
}

const LOGIN_URL = `/login?callbackUrl=${encodeURIComponent('/')}`;

function formatDate(d: Date | null): string {
  if (!d) return 'Baru saja';
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(d);
}

/** Ulasan & rating satu paket, tersimpan di Firestore. Muncul di modal detail paket. */
export const ReviewsPanel: React.FC<ReviewsPanelProps> = ({ packageSlug, packageName }) => {
  const [user, setUser] = useState<User | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(firebaseEnabled);
  const [loadError, setLoadError] = useState(firebaseEnabled ? '' : 'Firestore belum dikonfigurasi.');

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!firebaseAuth) return;
    return onAuthStateChanged(firebaseAuth, setUser);
  }, []);

  useEffect(() => {
    if (!firebaseEnabled) return;
    const unsub = watchReviews(
      packageSlug,
      (rows) => {
        setReviews(rows);
        setLoading(false);
      },
      (err) => {
        setLoadError(err.message);
        setLoading(false);
      }
    );
    return unsub;
  }, [packageSlug]);

  const { avg, count } = useMemo(() => {
    if (reviews.length === 0) return { avg: 0, count: 0 };
    const sum = reviews.reduce((a, r) => a + r.rating, 0);
    return { avg: sum / reviews.length, count: reviews.length };
  }, [reviews]);

  const isAdmin = user?.uid === ADMIN_UID;
  const alreadyReviewed = user ? reviews.some((r) => r.userId === user.uid) : false;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!user) {
      window.location.href = LOGIN_URL;
      return;
    }
    if (rating < 1) {
      setFormError('Pilih bintang dulu (1-5).');
      return;
    }
    setSubmitting(true);
    try {
      await addReview({
        packageSlug,
        rating,
        comment,
        userId: user.uid,
        author: user.displayName || user.email || 'Anonim',
      });
      setRating(0);
      setComment('');
    } catch (err) {
      setFormError(
        err instanceof Error && err.message.includes('permission')
          ? 'Ditolak aturan keamanan. Pastikan kamu sudah login.'
          : 'Gagal mengirim ulasan. Coba lagi.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteReview(id);
    } catch {
      setFormError('Gagal menghapus ulasan.');
    }
  };

  return (
    <div className="pt-2">
      <h4 className="text-xs font-heading font-bold uppercase tracking-wider text-neutral-400 mb-3 flex items-center gap-1.5">
        <MessageSquare className="w-4 h-4 text-[#D7FF3F]" />
        Ulasan Peserta
      </h4>

      {/* Ringkasan rata-rata */}
      <div className="flex items-center gap-3 mb-4">
        {count > 0 ? (
          <>
            <span className="text-2xl font-heading font-bold text-white">{avg.toFixed(1)}</span>
            <StarRating value={avg} size={18} />
            <span className="text-xs text-neutral-400">{count} ulasan</span>
          </>
        ) : (
          <span className="text-xs text-neutral-400">Belum ada ulasan. Jadilah yang pertama.</span>
        )}
      </div>

      {/* Form kirim ulasan */}
      {!alreadyReviewed && (
        <form onSubmit={handleSubmit} className="mb-5 p-3.5 rounded-xs bg-[#101114] border border-[#2D323B] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-neutral-300">Beri rating untuk {packageName}:</span>
            <StarRating value={rating} onChange={setRating} size={22} />
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={2}
            maxLength={500}
            placeholder={user ? 'Ceritakan pengalamanmu (opsional)' : 'Masuk dulu untuk menulis ulasan'}
            disabled={!user}
            className="w-full bg-[#17191E] border border-[#2D323B] rounded-xs px-3 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F02B35] disabled:opacity-60"
          />
          {formError && (
            <p className="text-[11px] text-[#F02B35] flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {formError}
            </p>
          )}
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={submitting}
            icon={user ? undefined : <LogIn className="w-4 h-4" />}
          >
            {submitting ? 'MENGIRIM...' : user ? 'KIRIM ULASAN' : 'MASUK UNTUK MENGULAS'}
          </Button>
        </form>
      )}

      {/* Daftar ulasan */}
      {loading ? (
        <p className="text-xs text-neutral-500">Memuat ulasan...</p>
      ) : loadError ? (
        <p className="text-xs text-[#F02B35]">{loadError}</p>
      ) : (
        <ul className="space-y-3">
          {reviews.map((r) => (
            <li key={r.id} className="p-3 rounded-xs bg-[#101114] border border-white/5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{r.author}</span>
                    <StarRating value={r.rating} size={13} />
                  </div>
                  <span className="text-[11px] text-neutral-500">{formatDate(r.createdAt)}</span>
                </div>
                {(isAdmin || user?.uid === r.userId) && (
                  <button
                    type="button"
                    onClick={() => handleDelete(r.id)}
                    aria-label="Hapus ulasan"
                    className="p-1.5 text-neutral-500 hover:text-[#F02B35] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              {r.comment && <p className="text-xs text-neutral-300 mt-1.5 whitespace-pre-line">{r.comment}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
