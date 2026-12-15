import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';

/** Halaman /admin/paket/*: wajib login sebagai admin. Non-admin diarahkan ke /admin (halaman "Akses ditolak"). */
export async function requireAdminPage(callbackUrl: string) {
  const session = await auth();
  if (!session?.user) redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  if (session.user.role !== 'admin') redirect('/admin');
  return session;
}
