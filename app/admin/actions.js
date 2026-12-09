'use server';

import { revalidatePath } from 'next/cache';
import { query } from '@/lib/db';
import { auth } from '@/lib/auth';

const STATUSES = ['baru', 'dihubungi', 'deal', 'batal'];

/** Ubah status inquiry. Dicek ulang di server: hanya admin yang boleh. */
export async function updateInquiryStatus(formData) {
  const session = await auth();
  if (session?.user?.role !== 'admin') throw new Error('Tidak diizinkan.');

  const id = Number(formData.get('id'));
  const status = String(formData.get('status'));
  if (!Number.isInteger(id) || !STATUSES.includes(status)) throw new Error('Data tidak valid.');

  await query('UPDATE inquiries SET status = $1 WHERE id = $2', [status, id]);
  revalidatePath('/admin');
}
