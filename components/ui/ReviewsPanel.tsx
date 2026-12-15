'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { firebaseAuth, firebaseEnabled, ADMIN_UID } from '@/lib/firebase';
import {
  watchReviews,
  addReview,
  deleteReview,
  COMMENT_MIN,
  COMMENT_MAX,
  type Review,
} from '@/lib/reviews';
import { StarRating } from './StarRating';
import { ReviewAvatar } from './ReviewAvatar';
import { Button } from './Button';
import { MessageSquare, Trash2, AlertCircle, LogIn, CheckCircle2 } from 'lucide-react';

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
  const [loadError, setLoadError] = useState(firebaseEnabled ? '' : 'Ulasan belum aktif.');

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
        setLoadError('');
      },
      (err) => {
        console.error('[reviews] gagal memuat:', err);
        setLoadError('Ulasan belum bisa dimuat. Coba muat ulang halaman.');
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
  const commentLen = comment.trim().length;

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
    if (commentLen < COMMENT_MIN) {
      setFormError(`Tulis ulasan minimal ${COMMENT_MIN} karakter.`);
      return;
    }
    setSubmitting(true);
    try {
      await addReview(user, { packageSlug, rating, comment });
      setRating(0);
      setComment('');
    } catch (err) {
      console.error('[reviews] gagal kirim:', err);
      setFormError('Gagal mengirim ulasan. Pastikan kamu sudah login, lalu coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteReview(id);
    } catch (err) {
      console.error('[reviews] gagal hapus:', err);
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
          <div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={2}
              maxLength={COMMENT_MAX}
              placeholder={user ? 'Ceritakan pengalamanmu (wajib)' : 'Masuk dulu untuk menulis ulasan'}
              disabled={!user}
              className="w-full bg-[#17191E] border border-[#2D323B] rounded-xs px-3 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F02B35] disabled:opacity-60"
            />
            {user && (
              <p className="text-[11px] text-neutral-500 mt-1 text-right">
                {commentLen}/{COMMENT_MAX}
                {commentLen > 0 && commentLen < COMMENT_MIN ? ` (minimal ${COMMENT_MIN})` : ''}
              </p>
            )}
          </div>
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
        <p className="text-xs text-neutral-500">{loadError}</p>
      ) : (
        <ul className="space-y-3">
          {reviews.map((r) => (
            <li key={r.id} className="p-3 rounded-xs bg-[#101114] border border-white/5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <ReviewAvatar name={r.author} photo={r.authorPhoto} size={34} />
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-white">{r.author}</span>
                      <span className="inline-flex items-center gap-0.5 text-[10px] text-[#D7FF3F]">
                        <CheckCircle2 className="w-3 h-3" /> Akun terverifikasi
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <StarRating value={r.rating} size={13} />
                      <span className="text-[11px] text-neutral-500">{formatDate(r.createdAt)}</span>
                    </div>
                  </div>
                </div>
                {(isAdmin || user?.uid === r.userId) && (
                  <button
                    type="button"
                    onClick={() => handleDelete(r.id)}
                    aria-label="Hapus ulasan"
                    className="p-1.5 text-neutral-500 hover:text-[#F02B35] transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              {r.comment && <p className="text-xs text-neutral-300 mt-2 whitespace-pre-line">{r.comment}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
