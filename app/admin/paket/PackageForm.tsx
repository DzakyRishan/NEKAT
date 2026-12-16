import { createPackage, updatePackage } from '../actions';

export const REGIONS = ['Sumatera', 'Jawa', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku & Papua'];
export const DIFFICULTIES = ['MENENGAH', 'MENANTANG', 'EKSTREM'];

export interface PackageRow {
  id: string;
  slug: string;
  name: string;
  location: string;
  region: string;
  activityCategory: string;
  difficulty: string;
  duration: string | null;
  priceFrom: number | null;
  priceNote: string | null;
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  fitnessRequirement: string | null;
  includedItems: string[];
  excludedItems: string[];
  preparation: string[];
  safetyNotes: string[];
  operationalNotice: string | null;
  imageUrl: string;
  imageAlt: string;
  featured: boolean;
  bookingCountRaw?: number;
  sortOrder: number;
}

interface Props {
  categories: { id: string; name: string }[];
  pkg?: PackageRow;
  error?: string;
}

const input =
  'w-full bg-[#101114] border border-[#2D323B] rounded-xs px-3 py-2 text-sm text-[#F5F3EE] focus:outline-none focus:border-[#F02B35]';
const label = 'block text-[11px] font-heading uppercase tracking-wider text-neutral-400 mb-1';

function Field({ name, title, hint, children }: { name: string; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className={label}>{title}</label>
      {children}
      {hint && <p className="text-[11px] text-neutral-500 mt-1">{hint}</p>}
    </div>
  );
}

function ListArea({ name, title, value }: { name: string; title: string; value?: string[] }) {
  return (
    <Field name={name} title={title} hint="Satu item per baris.">
      <textarea id={name} name={name} rows={4} defaultValue={(value ?? []).join('\n')} className={input} />
    </Field>
  );
}

/** Form tambah/edit paket. Dipakai /admin/paket/baru dan /admin/paket/[id]. */
export function PackageForm({ categories, pkg, error }: Props) {
  const editing = Boolean(pkg);

  return (
    <form action={editing ? updatePackage : createPackage} className="space-y-8">
      {error && (
        <p role="alert" className="border border-[#F02B35]/60 bg-[#F02B35]/10 text-[#ffb3b7] text-sm rounded-xs px-4 py-3">
          {error}
        </p>
      )}
      {editing && <input type="hidden" name="id" value={pkg!.id} />}

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field name="name" title="Nama paket *">
          <input id="name" name="name" required defaultValue={pkg?.name} className={input} />
        </Field>
        <Field
          name="slug"
          title="Slug (URL) *"
          hint={editing ? 'Slug tidak bisa diubah supaya ulasan & destinasi tetap tersambung.' : 'Huruf kecil dan tanda hubung, mis. pendakian-gunung-rinjani'}
        >
          <input
            id="slug"
            name="slug"
            required
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            defaultValue={pkg?.slug}
            readOnly={editing}
            className={`${input} ${editing ? 'opacity-60' : ''}`}
          />
        </Field>
        <Field name="location" title="Lokasi *">
          <input id="location" name="location" required defaultValue={pkg?.location} className={input} />
        </Field>
        <Field name="region" title="Wilayah *">
          <select id="region" name="region" required defaultValue={pkg?.region ?? REGIONS[1]} className={input}>
            {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </Field>
        <Field name="activityCategory" title="Kategori aktivitas *">
          <select id="activityCategory" name="activityCategory" required defaultValue={pkg?.activityCategory} className={input}>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>
        <Field name="difficulty" title="Tingkat kesulitan *">
          <select id="difficulty" name="difficulty" required defaultValue={pkg?.difficulty ?? 'MENANTANG'} className={input}>
            {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </Field>
        <Field name="duration" title="Durasi">
          <input id="duration" name="duration" placeholder="3 Hari 2 Malam" defaultValue={pkg?.duration ?? ''} className={input} />
        </Field>
        <Field name="priceFrom" title="Harga mulai (Rp)" hint="Kosongkan jika harga perlu konfirmasi.">
          <input id="priceFrom" name="priceFrom" type="number" min={0} step={1} defaultValue={pkg?.priceFrom ?? ''} className={input} />
        </Field>
        <Field name="priceNote" title="Catatan harga">
          <input id="priceNote" name="priceNote" placeholder="per orang, min. 4 peserta" defaultValue={pkg?.priceNote ?? ''} className={input} />
        </Field>
        <Field name="bookingCount" title="Jumlah pemesan (awal)" hint="Ditambah otomatis dengan inquiry masuk.">
          <input id="bookingCount" name="bookingCount" type="number" min={0} step={1} defaultValue={pkg?.bookingCountRaw ?? 45} className={input} />
        </Field>
        <Field name="sortOrder" title="Urutan tampil" hint="Angka kecil tampil lebih dulu.">
          <input id="sortOrder" name="sortOrder" type="number" step={1} defaultValue={pkg?.sortOrder ?? 0} className={input} />
        </Field>
      </section>

      <section className="space-y-4">
        <Field name="shortDescription" title="Deskripsi singkat *">
          <textarea id="shortDescription" name="shortDescription" rows={2} required defaultValue={pkg?.shortDescription} className={input} />
        </Field>
        <Field name="longDescription" title="Deskripsi lengkap *">
          <textarea id="longDescription" name="longDescription" rows={5} required defaultValue={pkg?.longDescription} className={input} />
        </Field>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field name="imageUrl" title="URL gambar *" hint='Contoh: /images/gunung-rinjani.jpg atau https://...'>
          <input id="imageUrl" name="imageUrl" required defaultValue={pkg?.imageUrl} className={input} />
        </Field>
        <Field name="imageAlt" title="Alt gambar *" hint="Deskripsi gambar untuk aksesibilitas.">
          <input id="imageAlt" name="imageAlt" required defaultValue={pkg?.imageAlt} className={input} />
        </Field>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ListArea name="highlights" title="Highlight" value={pkg?.highlights} />
        <ListArea name="preparation" title="Persiapan" value={pkg?.preparation} />
        <ListArea name="includedItems" title="Termasuk" value={pkg?.includedItems} />
        <ListArea name="excludedItems" title="Tidak termasuk" value={pkg?.excludedItems} />
        <ListArea name="safetyNotes" title="Catatan keselamatan" value={pkg?.safetyNotes} />
        <div className="space-y-4">
          <Field name="fitnessRequirement" title="Syarat kebugaran">
            <textarea id="fitnessRequirement" name="fitnessRequirement" rows={2} defaultValue={pkg?.fitnessRequirement ?? ''} className={input} />
          </Field>
          <Field name="operationalNotice" title="Info operasional">
            <textarea id="operationalNotice" name="operationalNotice" rows={2} defaultValue={pkg?.operationalNotice ?? ''} className={input} />
          </Field>
        </div>
      </section>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="featured" defaultChecked={pkg?.featured} className="accent-[#F02B35]" />
        Tampilkan sebagai paket unggulan
      </label>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          className="px-5 py-2.5 bg-[#F02B35] hover:bg-[#d41f29] text-white text-xs font-heading font-bold uppercase tracking-wider rounded-xs"
        >
          {editing ? 'Simpan perubahan' : 'Tambah paket'}
        </button>
        <a
          href="/admin/paket"
          className="px-5 py-2.5 border border-[#2D323B] hover:border-neutral-400 text-xs font-heading uppercase tracking-wider rounded-xs"
        >
          Batal
        </a>
      </div>
    </form>
  );
}
