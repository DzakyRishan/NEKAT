import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { auth, firebaseEnabled } from '@/lib/auth';
import { AuthForm } from '@/components/auth/AuthForm';

export const metadata: Metadata = { title: 'Masuk — NEKAT' };
export const dynamic = 'force-dynamic';

/** Hanya izinkan redirect ke path internal, supaya tidak bisa dipakai untuk open redirect. */
function safeCallback(value: string | string[] | undefined): string {
  const v = Array.isArray(value) ? value[0] : value;
  return v && v.startsWith('/') && !v.startsWith('//') ? v : '/';
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const callbackUrl = safeCallback(params.callbackUrl);
  const mode = params.mode === 'daftar' ? 'register' : 'login';

  const session = await auth();
  if (session?.user) redirect(callbackUrl);

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16 bg-[#101114]">
      <AuthForm
        firebaseEnabled={firebaseEnabled}
        callbackUrl={callbackUrl}
        initialMode={mode}
        oauthError={typeof params.error === 'string' ? params.error : undefined}
      />
    </main>
  );
}
