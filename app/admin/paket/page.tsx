import type { Metadata } from 'next';
import { query } from '@/lib/db';
import { requireAdminPage } from './guard';
import { DeletePackageButton } from './DeletePackageButton';

export const metadata: Metadata = { title: 'Admin Paket — NEKAT', robots: { index: false } };
export const dynamic = 'force-dynamic';

const OK_MESSAGE: Record<string, string> = {
  tambah: 'Paket baru berhasil ditambahkan.',
  simpan: 'Perubahan paket tersimpan.',
  hapus: 'Paket berhasil dihapus.',
};

interface Row {
  id: string;
  slug: string;
  name: string;
  location: string;
  difficulty: string;
  price_from: number | null;
  featured: boolean;
  booking_count: number;
  sort_order: number;
  category_name: string | null;
}

export default async function AdminPackagesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const session = await requireAdminPage('/admin/paket');
  const params = await searchParams;
  const ok = typeof params.ok === 'string' ? OK_MESSAGE[params.ok] : undefined;

  const rows = (await query(
    `SELECT p.id, p.slug, p.name, p.location, p.difficulty, p.price_from, p.featured, p.booking_count, p.sort_order,
            c.name AS category_name
       FROM packages p
       LEFT JOIN categories c ON c.id = p.activity_category
      ORDER BY p.booking_count DESC, p.sort_order, p.name`
  )) as Row[];

  const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

  return (
    <main className="min-h-screen bg-[#101114] text-[#F5F3EE] px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <a href="/admin" className="text-xs uppercase tracking-wider text-neutral-400 hover:text-white">
              ← Inquiry
            </a>
            <h1 className="text-3xl font-heading font-black uppercase tracking-tight mt-2">
              Kelola Paket<span className="text-[#F02B35]">.</span>
            </h1>
            <p className="text-sm text-neutral-400">
              {rows.length} paket · masuk sebagai {session.user.email}
            </p>
          </div>
          <a
            href="/admin/paket/baru"
            className="px-4 py-2 bg-[#F02B35] hover:bg-[#d41f29] text-white text-xs font-heading font-bold uppercase tracking-wider rounded-xs"
          >
            + Tambah paket
          </a>
        </div>

        {ok && (
          <p role="status" className="mb-6 border border-green-500/40 bg-green-500/10 text-green-300 text-sm rounded-xs px-4 py-3">
            {ok}
          </p>
        )}

        {rows.length === 0 ? (
          <div className="border border-dashed border-[#2D323B] rounded-sm p-12 text-center text-neutral-400">
            Belum ada paket. Klik &quot;Tambah paket&quot; untuk membuat yang pertama.
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#2D323B] rounded-sm">
            <table className="w-full text-sm">
              <thead className="bg-[#17191E] text-left text-[11px] font-heading uppercase tracking-wider text-neutral-400">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Paket</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-4 py-3">Kesulitan</th>
                  <th className="px-4 py-3">Peminat</th>
                  <th className="px-4 py-3">Harga mulai</th>
                  <th className="px-4 py-3">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2D323B]">
                {rows.map((r) => (
                  <tr key={r.id} className="align-top hover:bg-white/[0.02]">
                    <td className="px-4 py-3 text-neutral-500">{r.sort_order}</td>
                    <td className="px-4 py-3">
                      <p className="text-white font-semibold">
                        {r.name}
                        {r.featured && (
                          <span className="ml-2 px-1.5 py-0.5 text-[10px] font-bold uppercase rounded-xs bg-[#D7FF3F] text-[#101114]">
                            Unggulan
                          </span>
                        )}
                      </p>
                      <p className="text-neutral-400">{r.location}</p>
                      <p className="text-[11px] text-neutral-500">{r.slug}</p>
                    </td>
                    <td className="px-4 py-3 text-neutral-300">{r.category_name ?? '-'}</td>
                    <td className="px-4 py-3 text-neutral-300">{r.difficulty}</td>
                    <td className="px-4 py-3 text-[#FF6A24] font-mono">{r.booking_count}+</td>
                    <td className="px-4 py-3 text-neutral-300 whitespace-nowrap">
                      {r.price_from === null ? 'Konfirmasi' : rupiah.format(r.price_from)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <a
                          href={`/admin/paket/${encodeURIComponent(r.id)}`}
                          className="px-2.5 py-1 text-[11px] uppercase tracking-wider border border-[#2D323B] rounded-xs hover:border-[#D7FF3F]"
                        >
                          Edit
                        </a>
                        <DeletePackageButton id={r.id} name={r.name} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
