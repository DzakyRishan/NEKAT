import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { query } from '@/lib/db';
import { updateInquiryStatus } from './actions';

export const metadata: Metadata = { title: 'Admin Inquiry — NEKAT', robots: { index: false } };
export const dynamic = 'force-dynamic';

const STATUSES = ['baru', 'dihubungi', 'deal', 'batal'] as const;
type Status = (typeof STATUSES)[number];

const STATUS_STYLE: Record<Status, string> = {
  baru: 'bg-[#D7FF3F] text-[#101114]',
  dihubungi: 'bg-sky-400/20 text-sky-300 border border-sky-500/40',
  deal: 'bg-green-500/20 text-green-300 border border-green-500/40',
  batal: 'bg-neutral-600/30 text-neutral-400 border border-neutral-600',
};

interface InquiryRow {
  id: number;
  name: string;
  whatsapp: string;
  package_interest: string;
  destination: string;
  travel_date: string | null;
  participant_count: number;
  experience_level: string | null;
  notes: string | null;
  status: Status;
  created_at: Date;
  user_email: string | null;
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const session = await auth();
  if (!session?.user) redirect('/login?callbackUrl=/admin');

  if (session.user.role !== 'admin') {
    return (
      <main className="min-h-screen flex items-center justify-center px-4 bg-[#101114] text-[#F5F3EE]">
        <div className="text-center max-w-sm">
          <h1 className="text-2xl font-heading font-bold uppercase">Akses ditolak</h1>
          <p className="text-sm text-neutral-400 mt-2">
            Halaman ini khusus admin NEKAT. Kamu masuk sebagai {session.user.email}.
          </p>
          <a href="/" className="inline-block mt-6 text-xs uppercase tracking-wider text-[#D7FF3F] hover:underline">
            Kembali ke beranda
          </a>
        </div>
      </main>
    );
  }

  const params = await searchParams;
  const filter = STATUSES.includes(params.status as Status) ? (params.status as Status) : null;

  const [rows, counts] = await Promise.all([
    query(
      `SELECT i.*, u.email AS user_email
         FROM inquiries i
         LEFT JOIN users u ON u.id = i.user_id
        WHERE ($1::text IS NULL OR i.status = $1)
        ORDER BY i.created_at DESC
        LIMIT 200`,
      [filter]
    ) as Promise<InquiryRow[]>,
    query(`SELECT status, COUNT(*)::int AS n FROM inquiries GROUP BY status`) as Promise<
      { status: Status; n: number }[]
    >,
  ]);

  const countOf = (s: Status) => counts.find((c) => c.status === s)?.n ?? 0;
  const total = counts.reduce((a, c) => a + c.n, 0);
  const fmt = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta' });

  return (
    <main className="min-h-screen bg-[#101114] text-[#F5F3EE] px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <a href="/" className="text-xs uppercase tracking-wider text-neutral-400 hover:text-white">
              ← Beranda
            </a>
            <h1 className="text-3xl font-heading font-black uppercase tracking-tight mt-2">
              Inquiry Konsultasi<span className="text-[#F02B35]">.</span>
            </h1>
            <p className="text-sm text-neutral-400">Masuk sebagai {session.user.email}</p>
            <a
              href="/admin/paket"
              className="inline-block mt-3 px-3 py-1.5 text-xs font-heading uppercase tracking-wider border border-[#D7FF3F]/60 text-[#D7FF3F] rounded-sm hover:bg-[#D7FF3F]/10"
            >
              Kelola paket →
            </a>
          </div>

          <nav className="flex flex-wrap gap-2 text-xs font-heading uppercase tracking-wider">
            <a
              href="/admin"
              className={`px-3 py-1.5 rounded-sm border ${!filter ? 'border-[#F02B35] text-white' : 'border-[#2D323B] text-neutral-400 hover:text-white'}`}
            >
              Semua ({total})
            </a>
            {STATUSES.map((s) => (
              <a
                key={s}
                href={`/admin?status=${s}`}
                className={`px-3 py-1.5 rounded-sm border ${filter === s ? 'border-[#F02B35] text-white' : 'border-[#2D323B] text-neutral-400 hover:text-white'}`}
              >
                {s} ({countOf(s)})
              </a>
            ))}
          </nav>
        </div>

        {rows.length === 0 ? (
          <div className="border border-dashed border-[#2D323B] rounded-sm p-12 text-center text-neutral-400">
            Belum ada inquiry{filter ? ` dengan status "${filter}"` : ''}.
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#2D323B] rounded-sm">
            <table className="w-full text-sm">
              <thead className="bg-[#17191E] text-left text-[11px] font-heading uppercase tracking-wider text-neutral-400">
                <tr>
                  <th className="px-4 py-3">Masuk</th>
                  <th className="px-4 py-3">Pengirim</th>
                  <th className="px-4 py-3">Paket / Destinasi</th>
                  <th className="px-4 py-3">Detail</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2D323B]">
                {rows.map((r) => (
                  <tr key={r.id} className="align-top hover:bg-white/[0.02]">
                    <td className="px-4 py-3 whitespace-nowrap text-neutral-400">
                      #{r.id}
                      <br />
                      {fmt.format(new Date(r.created_at))}
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-white font-semibold">{r.name}</p>
                      <a
                        href={`https://wa.me/${r.whatsapp.replace(/^0/, '62')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#D7FF3F] hover:underline"
                      >
                        {r.whatsapp}
                      </a>
                      {r.user_email && <p className="text-[11px] text-neutral-500">{r.user_email}</p>}
                    </td>
                    <td className="px-4 py-3">
                      <p>{r.package_interest}</p>
                      <p className="text-neutral-400">{r.destination}</p>
                    </td>
                    <td className="px-4 py-3 text-neutral-300 max-w-xs">
                      <p>
                        {r.participant_count} orang
                        {r.travel_date ? ` · ${r.travel_date}` : ''}
                        {r.experience_level ? ` · ${r.experience_level}` : ''}
                      </p>
                      {r.notes && <p className="text-neutral-400 mt-1 whitespace-pre-line">{r.notes}</p>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded-sm text-[11px] font-bold uppercase ${STATUS_STYLE[r.status]}`}>
                        {r.status}
                      </span>
                      <form action={updateInquiryStatus} className="mt-2 flex gap-1">
                        <input type="hidden" name="id" value={r.id} />
                        <select
                          name="status"
                          defaultValue={r.status}
                          aria-label={`Ubah status inquiry #${r.id}`}
                          className="bg-[#101114] border border-[#2D323B] rounded-xs px-2 py-1 text-xs"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          className="px-2 py-1 text-[11px] uppercase tracking-wider border border-[#2D323B] rounded-xs hover:border-[#F02B35]"
                        >
                          Simpan
                        </button>
                      </form>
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
