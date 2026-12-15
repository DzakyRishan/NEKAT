'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { firebaseAuth, initFirebaseAnalytics } from '@/lib/firebase';
import { Button } from '@/components/ui/Button';
import { AlertCircle, ArrowLeft, LogIn, UserPlus } from 'lucide-react';

interface AuthFormProps {
  firebaseEnabled: boolean;
  callbackUrl: string;
  initialMode: 'login' | 'register';
  oauthError?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass = (hasError: boolean) =>
  `w-full bg-[#101114] border ${
    hasError ? 'border-[#F02B35]' : 'border-[#2D323B]'
  } rounded-xs px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F02B35]`;

const labelClass =
  'block text-xs font-heading font-semibold uppercase tracking-wider text-neutral-300 mb-1.5';

function GoogleIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.9-5.5 3.9-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.3 14.6 2.3 12 2.3 6.6 2.3 2.3 6.6 2.3 12s4.3 9.7 9.7 9.7c5.6 0 9.3-3.9 9.3-9.5 0-.6-.1-1.1-.2-1.6H12z" />
    </svg>
  );
}

function mapFirebaseError(err: unknown): string {
  const code = typeof err === 'object' && err !== null && 'code' in err ? String((err as { code: unknown }).code) : '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email atau password salah.';
    case 'auth/email-already-in-use':
      return 'Email sudah terdaftar. Silakan masuk.';
    case 'auth/weak-password':
      return 'Password terlalu lemah. Gunakan minimal 8 karakter.';
    case 'auth/invalid-email':
      return 'Format email tidak valid.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Login Google dibatalkan.';
    case 'auth/popup-blocked':
      return 'Popup login diblokir browser. Izinkan popup lalu coba lagi.';
    case 'auth/operation-not-allowed':
      return 'Metode login ini belum diaktifkan di Firebase Console (Authentication → Sign-in method).';
    case 'auth/unauthorized-domain':
      return 'Domain ini belum diizinkan di Firebase Console (Authentication → Settings → Authorized domains).';
    case 'auth/too-many-requests':
      return 'Terlalu banyak percobaan. Coba lagi beberapa saat lagi.';
    default:
      if (err instanceof Error && err.message) return err.message;
      return 'Tidak dapat terhubung ke layanan autentikasi. Coba lagi.';
  }
}

export function AuthForm({ firebaseEnabled, callbackUrl, initialMode, oauthError }: AuthFormProps) {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState(
    oauthError ? 'Login Google gagal. Coba lagi atau pakai email.' : ''
  );
  const [loading, setLoading] = useState(false);
  const [resetInfo, setResetInfo] = useState('');

  useEffect(() => {
    void initFirebaseAnalytics();
  }, []);

  const switchMode = (next: 'login' | 'register') => {
    setMode(next);
    setErrors({});
    setFormError('');
    setResetInfo('');
  };

  /** Kirim email reset password lewat Firebase. Pesan sukses dibuat sama untuk email terdaftar/tidak, supaya daftar akun tidak bocor. */
  const handleForgotPassword = async () => {
    setErrors({});
    setFormError('');
    setResetInfo('');
    const cleanEmail = email.trim().toLowerCase();
    if (!EMAIL_RE.test(cleanEmail)) {
      setErrors({ email: 'Isi email akunmu dulu, lalu klik "Lupa password?" lagi.' });
      return;
    }
    if (!firebaseEnabled || !firebaseAuth) {
      setFormError('Firebase belum dikonfigurasi di .env.local.');
      return;
    }
    setLoading(true);
    try {
      firebaseAuth.languageCode = 'id';
      await sendPasswordResetEmail(firebaseAuth, cleanEmail);
      setResetInfo(`Kalau ${cleanEmail} terdaftar, link reset password sudah dikirim. Cek inbox atau folder spam.`);
    } catch (err) {
      const code = typeof err === 'object' && err !== null && 'code' in err ? String((err as { code: unknown }).code) : '';
      if (code === 'auth/user-not-found') {
        setResetInfo(`Kalau ${cleanEmail} terdaftar, link reset password sudah dikirim. Cek inbox atau folder spam.`);
      } else {
        setFormError(mapFirebaseError(err));
      }
    } finally {
      setLoading(false);
    }
  };

  const syncServerSession = async (idToken: string, displayName?: string) => {
    const res = await fetch('/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken, name: displayName }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.error || 'Gagal menyimpan sesi login.');
    }
    router.push(callbackUrl);
    router.refresh();
  };

  const handleGoogleAuth = async () => {
    if (!firebaseEnabled || !firebaseAuth) {
      setFormError('Firebase belum dikonfigurasi di .env.local.');
      return;
    }
    setErrors({});
    setFormError('');
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const cred = await signInWithPopup(firebaseAuth, provider);
      const idToken = await cred.user.getIdToken();
      await syncServerSession(idToken);
    } catch (err) {
      setFormError(mapFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setFormError('');

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const fieldErrors: Record<string, string> = {};

    if (mode === 'register' && !cleanName) {
      fieldErrors.name = 'Nama wajib diisi.';
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      fieldErrors.email = 'Format email tidak valid.';
    }
    if (mode === 'register' && password.length < 8) {
      fieldErrors.password = 'Password minimal 8 karakter.';
    } else if (mode === 'login' && !password) {
      fieldErrors.password = 'Password wajib diisi.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    if (!firebaseEnabled || !firebaseAuth) {
      setFormError('Firebase belum dikonfigurasi di .env.local.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'register') {
        const cred = await createUserWithEmailAndPassword(firebaseAuth, cleanEmail, password);
        await updateProfile(cred.user, { displayName: cleanName }).catch(() => {});
        const idToken = await cred.user.getIdToken(true);
        await syncServerSession(idToken, cleanName);
      } else {
        const cred = await signInWithEmailAndPassword(firebaseAuth, cleanEmail, password);
        const idToken = await cred.user.getIdToken();
        await syncServerSession(idToken);
      }
    } catch (err) {
      setFormError(mapFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <a
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-heading uppercase tracking-wider text-neutral-400 hover:text-white mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Kembali ke beranda
      </a>

      <div className="bg-[#17191E] border border-[#2D323B] rounded-sm p-6 sm:p-8 text-[#F5F3EE]">
        <div className="mb-6">
          <span className="font-heading font-black tracking-tighter text-3xl text-white">
            NEKAT<span className="text-[#F02B35]">.</span>
          </span>
          <p className="text-sm text-neutral-400 mt-1">
            {mode === 'login'
              ? 'Masuk untuk mengirim formulir konsultasi petualangan.'
              : 'Buat akun NEKAT baru dengan email.'}
          </p>
        </div>

        {/* Tab Masuk / Daftar */}
        <div className="grid grid-cols-2 mb-6 border border-[#2D323B] rounded-xs overflow-hidden" role="tablist">
          {(['login', 'register'] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => switchMode(m)}
              className={`py-2.5 text-xs font-heading font-semibold uppercase tracking-wider transition-colors ${
                mode === m ? 'bg-[#F02B35] text-white' : 'bg-transparent text-neutral-400 hover:text-white'
              }`}
            >
              {m === 'login' ? 'Masuk' : 'Daftar'}
            </button>
          ))}
        </div>

        {/* Google via Firebase Auth */}
        <button
          type="button"
          disabled={!firebaseEnabled || loading}
          onClick={handleGoogleAuth}
          className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#101114] font-semibold text-sm py-2.5 rounded-sm hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <GoogleIcon />
          {mode === 'login' ? 'Masuk dengan Google' : 'Daftar dengan Google'}
        </button>
        {!firebaseEnabled && (
          <p className="text-[11px] text-neutral-500 mt-1.5">
            Firebase belum dikonfigurasi (NEXT_PUBLIC_FIREBASE_* di .env.local).
          </p>
        )}

        <div className="flex items-center gap-3 my-5 text-[11px] uppercase tracking-wider text-neutral-500">
          <div className="flex-1 h-px bg-[#2D323B]" /> atau pakai email <div className="flex-1 h-px bg-[#2D323B]" />
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {mode === 'register' && (
            <div>
              <label htmlFor="auth-name" className={labelClass}>Nama</label>
              <input
                id="auth-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass(!!errors.name)}
                placeholder="Contoh: Rian Pratama"
              />
              {errors.name && <p className="text-[11px] text-[#F02B35] mt-1">{errors.name}</p>}
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className={labelClass}>Email</label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass(!!errors.email)}
              placeholder="nama@email.com"
            />
            {errors.email && <p className="text-[11px] text-[#F02B35] mt-1">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="auth-password" className={labelClass}>Password</label>
            <input
              id="auth-password"
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass(!!errors.password)}
              placeholder={mode === 'register' ? 'Minimal 8 karakter' : ''}
            />
            {errors.password && <p className="text-[11px] text-[#F02B35] mt-1">{errors.password}</p>}
            {mode === 'login' && (
              <div className="text-right mt-1.5">
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={loading}
                  className="text-[11px] text-neutral-400 hover:text-[#D7FF3F] hover:underline disabled:opacity-50"
                >
                  Lupa password?
                </button>
              </div>
            )}
          </div>

          {resetInfo && (
            <div role="status" className="p-3 rounded-xs bg-green-950/40 border border-green-800 text-green-300 text-xs">
              {resetInfo}
            </div>
          )}

          {formError && (
            <div className="p-3 rounded-xs bg-red-950/40 border border-red-800 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={loading}
            icon={mode === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            className="w-full"
          >
            {loading ? 'MEMPROSES...' : mode === 'login' ? 'MASUK' : 'DAFTAR & MASUK'}
          </Button>
        </form>

        <p className="text-xs text-neutral-400 mt-5 text-center">
          {mode === 'login' ? 'Belum punya akun? ' : 'Sudah punya akun? '}
          <button
            type="button"
            onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
            className="text-[#D7FF3F] hover:underline"
          >
            {mode === 'login' ? 'Daftar di sini' : 'Masuk di sini'}
          </button>
        </p>
      </div>
    </div>
  );
}
