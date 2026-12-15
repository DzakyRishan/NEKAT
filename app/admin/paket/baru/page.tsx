import type { Metadata } from 'next';
import { getCategories } from '@/lib/queries';
import { requireAdminPage } from '../guard';
import { PackageForm } from '../PackageForm';

export const metadata: Metadata = { title: 'Tambah Paket — NEKAT', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function NewPackagePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdminPage('/admin/paket/baru');
  const params = await searchParams;
  const error = typeof params.error === 'string' ? params.error : undefined;
  const categories = (await getCategories()) as { id: string; name: string }[];

  return (
    <main className="min-h-screen bg-[#101114] text-[#F5F3EE] px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-4xl mx-auto">
        <a href="/admin/paket" className="text-xs uppercase tracking-wider text-neutral-400 hover:text-white">
          ← Kelola paket
        </a>
        <h1 className="text-3xl font-heading font-black uppercase tracking-tight mt-2 mb-8">
          Tambah Paket<span className="text-[#F02B35]">.</span>
        </h1>
        <PackageForm categories={categories} error={error} />
      </div>
    </main>
  );
}
