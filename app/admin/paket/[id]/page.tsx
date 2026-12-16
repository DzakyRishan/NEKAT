import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { query } from '@/lib/db';
import { PACKAGE_COLUMNS } from '@/lib/api';
import { getCategories } from '@/lib/queries';
import { requireAdminPage } from '../guard';
import { PackageForm, type PackageRow } from '../PackageForm';

export const metadata: Metadata = { title: 'Edit Paket — NEKAT', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function EditPackagePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  await requireAdminPage(`/admin/paket/${encodeURIComponent(id)}`);
  const sp = await searchParams;
  const error = typeof sp.error === 'string' ? sp.error : undefined;

  const [rows, categories] = await Promise.all([
    query(`SELECT ${PACKAGE_COLUMNS}, booking_count AS "bookingCountRaw", sort_order AS "sortOrder" FROM packages WHERE id = $1`, [id]) as Promise<PackageRow[]>,
    getCategories() as Promise<{ id: string; name: string }[]>,
  ]);
  if (rows.length === 0) notFound();

  return (
    <main className="min-h-screen bg-[#101114] text-[#F5F3EE] px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-4xl mx-auto">
        <a href="/admin/paket" className="text-xs uppercase tracking-wider text-neutral-400 hover:text-white">
          ← Kelola paket
        </a>
        <h1 className="text-3xl font-heading font-black uppercase tracking-tight mt-2 mb-8">
          Edit: {rows[0].name}<span className="text-[#F02B35]">.</span>
        </h1>
        <PackageForm categories={categories} pkg={rows[0]} error={error} />
      </div>
    </main>
  );
}
