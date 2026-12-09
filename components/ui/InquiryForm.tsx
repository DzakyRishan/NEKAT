'use client';

import React, { useMemo, useState } from 'react';
import { InquiryFormData, AdventurePackage, IndonesianDestination, SessionUser } from '@/types';
import { buildConsultationMessage, getWhatsAppUrl } from '@/lib/whatsapp';
import { Button } from './Button';
import { MessageSquare, AlertCircle, CheckCircle, Send, LogIn, Layers } from 'lucide-react';

const LOGIN_URL = `/login?callbackUrl=${encodeURIComponent('/#kontak')}`;
const CUSTOM_ACTIVITY_VALUE = 'Kustom Ekspedisi / Belum Yakin';
const OTHER_ACTIVITY_SELECT_VALUE = '__OTHER_ACTIVITY__';
const RECOMMEND_DEST_VALUE = 'Butuh Rekomendasi Destinasi';
const GENERIC_ACTIVITY_WORDS = new Set([
  'pendakian',
  'arung',
  'jeram',
  'ekspedisi',
  'rock',
  'climbing',
  'kaldera',
  'sungai',
  'paralayang',
  'surfing',
  'off-road',
  'kepulauan',
  'tebing',
  'puncak',
  'bukit',
  'trekking',
  'gunung',
  'kawah',
  'ngarai',
  'lembah',
]);

interface InquiryFormProps {
  packages: AdventurePackage[];
  destinations: IndonesianDestination[];
  onShowNoticeModal: (message: string, context: string) => void;
  /** null = belum login: form tetap tampil, tapi kirim diarahkan ke halaman login. */
  user: SessionUser | null;
  initialPackage?: string;
  initialDestination?: string;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  packages,
  destinations,
  onShowNoticeModal,
  user,
  initialPackage = '',
  initialDestination = '',
}) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: user?.name ?? '',
    whatsapp: '',
    packageInterest: initialPackage,
    destination: initialDestination,
    travelDate: '',
    participantCount: '2',
    experienceLevel: 'Pemula Aktif',
    notes: '',
    consent: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [showAllDestinations, setShowAllDestinations] = useState(false);
  const [showAllActivities, setShowAllActivities] = useState(false);
  const [isCustomActivity, setIsCustomActivity] = useState(false);
  const [customActivityInput, setCustomActivityInput] = useState('');

  const [prevPkg, setPrevPkg] = useState(initialPackage);
  if (initialPackage !== prevPkg) {
    setPrevPkg(initialPackage);
    if (initialPackage) {
      setIsCustomActivity(false);
      setShowAllActivities(false);
      setShowAllDestinations(false);
      setFormData((prev) => ({ ...prev, packageInterest: initialPackage }));
    }
  }

  const [prevDest, setPrevDest] = useState(initialDestination);
  if (initialDestination !== prevDest) {
    setPrevDest(initialDestination);
    if (initialDestination) {
      setShowAllActivities(false);
      setShowAllDestinations(false);
      setFormData((prev) => ({ ...prev, destination: initialDestination }));
    }
  }

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!formData.name.trim()) {
      errs.name = 'Nama lengkap wajib diisi.';
    }

    const cleanPhone = formData.whatsapp.replace(/[^0-9]/g, '');
    if (!cleanPhone) {
      errs.whatsapp = 'Nomor WhatsApp wajib diisi.';
    } else if (cleanPhone.length < 9 || cleanPhone.length > 15) {
      errs.whatsapp = 'Nomor WhatsApp tidak valid (harus 9 - 15 digit angka).';
    }

    if (!formData.packageInterest.trim()) {
      errs.packageInterest = 'Pilih aktivitas atau paket yang diminati.';
    }

    if (!formData.destination.trim()) {
      errs.destination = 'Pilih destinasi rencana perjalanan.';
    }

    const count = parseInt(formData.participantCount, 10);
    if (isNaN(count) || count < 1) {
      errs.participantCount = 'Jumlah peserta minimal 1 orang.';
    }

    if (!formData.consent) {
      errs.consent = 'Harap setujui untuk dihubungi oleh tim NEKAT.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      window.location.href = LOGIN_URL;
      return;
    }
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError('');
    setSubmitSuccess(false);

    // Buka tab kosong dulu (masih di dalam event klik) supaya tidak diblokir popup blocker,
    // lalu isi URL WhatsApp setelah data tersimpan di database.
    const message = buildConsultationMessage({
      source: 'inquiry_form',
      packageName: formData.packageInterest,
      location: formData.destination,
      formData: formData,
    });
    const { url, isConfigured } = getWhatsAppUrl(message);
    const waWindow = isConfigured && url ? window.open('', '_blank') : null;

    try {
      // 1. Simpan ke tabel inquiries lewat POST /api/inquiries
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        waWindow?.close();
        if (res.status === 401) {
          // Sesi habis: minta login ulang.
          window.location.href = LOGIN_URL;
          return;
        }
        if (res.status === 422 && json.details) {
          setErrors(json.details);
        } else {
          setSubmitError(json.error || 'Gagal menyimpan formulir. Coba lagi.');
        }
        return;
      }

      // 2. Tersimpan: lanjutkan ke WhatsApp seperti sebelumnya
      setSubmitSuccess(true);
      if (waWindow && url) {
        waWindow.opener = null;
        waWindow.location.href = url;
      } else if (isConfigured && url) {
        window.location.assign(url);
      } else {
        onShowNoticeModal(message, `Formulir: ${formData.packageInterest}`);
      }
    } catch {
      waWindow?.close();
      setSubmitError('Tidak dapat terhubung ke server. Periksa koneksi lalu coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    field: keyof InquiryFormData,
    value: string | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Katalog aktivitas per wilayah (menggabungkan paket utama + sampleActivities tiap wilayah tanpa duplikat)
  const { activityGroups, activityRegionMap } = useMemo(() => {
    const regionMap = new Map<string, string>();
    const groups = destinations.map((dest) => {
      const regionPackages = packages.filter((p) => p.region === dest.region);
      const pkgTextCorpus = regionPackages
        .map((p) => `${p.name} ${p.location}`.toLowerCase())
        .join(' ');

      const items: { value: string; label: string; destinationName: string }[] = regionPackages.map(
        (pkg) => ({
          value: pkg.name,
          label: `${pkg.name} (${pkg.difficulty})`,
          destinationName: dest.name,
        })
      );

      for (const sample of dest.sampleActivities ?? []) {
        const keywords = sample
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, ' ')
          .split(/\s+/)
          .filter((w) => w.length >= 4 && !GENERIC_ACTIVITY_WORDS.has(w));

        const alreadyCovered =
          keywords.length > 0 && keywords.some((kw) => pkgTextCorpus.includes(kw));

        if (!alreadyCovered) {
          items.push({
            value: sample,
            label: `${sample} (Eksplorasi)`,
            destinationName: dest.name,
          });
        }
      }

      for (const item of items) {
        regionMap.set(item.value, dest.name);
      }

      return {
        destinationName: dest.name,
        items,
      };
    });

    return { activityGroups: groups, activityRegionMap: regionMap };
  }, [destinations, packages]);

  const selectedRegionGroup = activityGroups.find(
    (g) => g.destinationName === formData.destination
  );
  const matchedRegionForActivity = !isCustomActivity
    ? activityRegionMap.get(formData.packageInterest)
    : undefined;

  const isDestinationCurated = Boolean(matchedRegionForActivity) && !showAllDestinations;
  const isActivityCurated = Boolean(selectedRegionGroup) && !showAllActivities;

  const visibleDestinations = isDestinationCurated
    ? destinations.filter((d) => d.name === matchedRegionForActivity)
    : destinations;

  // Pilih Wilayah (kiri): kurasi daftar Aktivitas di kanan hanya untuk wilayah ini
  const handleDestinationChange = (nextDest: string) => {
    const currentPkgRegion = activityRegionMap.get(formData.packageInterest);
    const shouldResetPkg =
      !isCustomActivity &&
      Boolean(nextDest) &&
      nextDest !== RECOMMEND_DEST_VALUE &&
      Boolean(currentPkgRegion) &&
      currentPkgRegion !== nextDest;

    setShowAllDestinations(false);
    setShowAllActivities(false);

    setFormData((prev) => ({
      ...prev,
      destination: nextDest,
      packageInterest: shouldResetPkg ? '' : prev.packageInterest,
    }));

    if (errors.destination) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.destination;
        return next;
      });
    }
  };

  // Pilih Aktivitas/Paket (kanan): otomatis kurasi Wilayah di kiri sesuai aktivitas yang dipilih
  const handlePackageChange = (nextPkg: string) => {
    if (nextPkg === OTHER_ACTIVITY_SELECT_VALUE) {
      setIsCustomActivity(true);
      setFormData((prev) => ({
        ...prev,
        packageInterest: customActivityInput.trim(),
      }));
      return;
    }

    setIsCustomActivity(false);
    setShowAllActivities(false);
    setShowAllDestinations(false);

    const matchedDest = activityRegionMap.get(nextPkg);
    setFormData((prev) => ({
      ...prev,
      packageInterest: nextPkg,
      destination: matchedDest ?? prev.destination,
    }));

    setErrors((prev) => {
      if (!prev.packageInterest && !(matchedDest && prev.destination)) return prev;
      const next = { ...prev };
      delete next.packageInterest;
      if (matchedDest) delete next.destination;
      return next;
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#17191E] border border-[#2D323B] rounded-sm p-6 sm:p-8 space-y-5 text-[#F5F3EE]"
    >
      <div className="border-b border-[#2D323B] pb-4">
        <h3 className="text-xl sm:text-2xl font-heading font-bold uppercase tracking-tight text-white flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-[#F02B35]" />
          Formulir Konsultasi Petualangan
        </h3>
        <p className="text-xs sm:text-sm text-neutral-400 mt-1">
          Isi detail rencana ekspedisimu. Tim NEKAT akan menyiapkan rekomendasi, mengecek ketersediaan izin dan jadwal dengan operator lokal.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Nama */}
        <div>
          <label htmlFor="inq-name" className="block text-xs font-heading font-semibold uppercase tracking-wider text-neutral-300 mb-1.5">
            Nama Lengkap <span className="text-[#F02B35]">*</span>
          </label>
          <input
            id="inq-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Contoh: Rian Pratama"
            className={`w-full bg-[#101114] border ${
              errors.name ? 'border-[#F02B35]' : 'border-[#2D323B]'
            } rounded-xs px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F02B35]`}
          />
          {errors.name && (
            <p className="text-[11px] text-[#F02B35] mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.name}
            </p>
          )}
        </div>

        {/* Nomor WhatsApp */}
        <div>
          <label htmlFor="inq-wa" className="block text-xs font-heading font-semibold uppercase tracking-wider text-neutral-300 mb-1.5">
            Nomor WhatsApp Anda <span className="text-[#F02B35]">*</span>
          </label>
          <input
            id="inq-wa"
            type="tel"
            required
            value={formData.whatsapp}
            onChange={(e) => handleChange('whatsapp', e.target.value)}
            placeholder="Contoh: 081234567890"
            className={`w-full bg-[#101114] border ${
              errors.whatsapp ? 'border-[#F02B35]' : 'border-[#2D323B]'
            } rounded-xs px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F02B35]`}
          />
          {errors.whatsapp && (
            <p className="text-[11px] text-[#F02B35] mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.whatsapp}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Kiri: Wilayah / Destinasi Rencana */}
        <div>
          <label htmlFor="inq-dest" className="block text-xs font-heading font-semibold uppercase tracking-wider text-neutral-300 mb-1.5">
            Wilayah / Destinasi Rencana <span className="text-[#F02B35]">*</span>
          </label>
          <select
            id="inq-dest"
            value={formData.destination}
            onChange={(e) => handleDestinationChange(e.target.value)}
            className={`w-full bg-[#101114] border ${
              errors.destination ? 'border-[#F02B35]' : 'border-[#2D323B]'
            } rounded-xs px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F02B35]`}
          >
            {!isDestinationCurated && (
              <option value="">-- Pilih Wilayah Destinasi --</option>
            )}
            {visibleDestinations.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name} ({d.terrainType.slice(0, 30)}...)
              </option>
            ))}
            {!isDestinationCurated && (
              <option value={RECOMMEND_DEST_VALUE}>Butuh Rekomendasi Tim Sesuai Budget & Waktu</option>
            )}
          </select>

          {matchedRegionForActivity && (
            <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px]">
              <span className="text-neutral-400">
                {isDestinationCurated
                  ? `Terkurasi untuk aktivitas ini`
                  : `Menampilkan semua wilayah`}
              </span>
              <button
                type="button"
                onClick={() => setShowAllDestinations((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-xs bg-white/5 border border-[#2D323B] text-[#D7FF3F] hover:border-[#D7FF3F]/60 hover:bg-white/10 transition-colors font-heading uppercase tracking-wider text-[10px]"
              >
                <Layers className="w-3 h-3" />
                {isDestinationCurated ? 'Lainnya dari aktivitas ini' : 'Hanya wilayah aktivitas ini'}
              </button>
            </div>
          )}

          {errors.destination && (
            <p className="text-[11px] text-[#F02B35] mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.destination}
            </p>
          )}
        </div>

        {/* Kanan: Minat Paket / Aktivitas */}
        <div>
          <label htmlFor="inq-pkg" className="block text-xs font-heading font-semibold uppercase tracking-wider text-neutral-300 mb-1.5">
            Aktivitas / Paket Diminati <span className="text-[#F02B35]">*</span>
          </label>
          <select
            id="inq-pkg"
            value={isCustomActivity ? OTHER_ACTIVITY_SELECT_VALUE : formData.packageInterest}
            onChange={(e) => handlePackageChange(e.target.value)}
            className={`w-full bg-[#101114] border ${
              errors.packageInterest ? 'border-[#F02B35]' : 'border-[#2D323B]'
            } rounded-xs px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F02B35]`}
          >
            <option value="">
              {isActivityCurated && selectedRegionGroup
                ? `-- Pilih Aktivitas di ${selectedRegionGroup.destinationName} --`
                : '-- Pilih Paket / Minat Aktivitas --'}
            </option>

            {isActivityCurated && selectedRegionGroup ? (
              <>
                {selectedRegionGroup.items.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
                <option value={OTHER_ACTIVITY_SELECT_VALUE}>
                  Aktivitas lainnya di {selectedRegionGroup.destinationName} (tulis sendiri)...
                </option>
                <option value={CUSTOM_ACTIVITY_VALUE}>
                  Kustom Ekspedisi / Butuh Rekomendasi Rute di {selectedRegionGroup.destinationName}
                </option>
              </>
            ) : (
              <>
                {activityGroups.map((group) => (
                  <optgroup key={group.destinationName} label={group.destinationName}>
                    {group.items.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
                <option value={OTHER_ACTIVITY_SELECT_VALUE}>
                  Aktivitas lainnya (tulis sendiri)...
                </option>
                <option value={CUSTOM_ACTIVITY_VALUE}>
                  Kustom Ekspedisi / Ingin Konsultasi Rute Lain
                </option>
              </>
            )}
          </select>

          {isCustomActivity && (
            <input
              type="text"
              value={customActivityInput}
              onChange={(e) => {
                const val = e.target.value;
                setCustomActivityInput(val);
                handleChange('packageInterest', val);
              }}
              placeholder={
                selectedRegionGroup
                  ? `Tulis aktivitas / rute di ${selectedRegionGroup.destinationName} (mis. Pendakian Semeru)`
                  : 'Tulis nama aktivitas atau rute yang diinginkan'
              }
              className="mt-2 w-full bg-[#101114] border border-[#2D323B] rounded-xs px-3.5 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F02B35]"
            />
          )}

          {selectedRegionGroup && (
            <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px]">
              <span className="text-neutral-400">
                {isActivityCurated
                  ? `Hanya kurasi wilayah ${selectedRegionGroup.destinationName}`
                  : `Menampilkan semua wilayah`}
              </span>
              <button
                type="button"
                onClick={() => setShowAllActivities((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-xs bg-white/5 border border-[#2D323B] text-[#D7FF3F] hover:border-[#D7FF3F]/60 hover:bg-white/10 transition-colors font-heading uppercase tracking-wider text-[10px]"
              >
                <Layers className="w-3 h-3" />
                {isActivityCurated
                  ? 'Lainnya di luar wilayah ini'
                  : `Hanya kurasi ${selectedRegionGroup.destinationName}`}
              </button>
            </div>
          )}

          {errors.packageInterest && (
            <p className="text-[11px] text-[#F02B35] mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.packageInterest}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Jumlah Peserta */}
        <div>
          <label htmlFor="inq-count" className="block text-xs font-heading font-semibold uppercase tracking-wider text-neutral-300 mb-1.5">
            Jumlah Peserta <span className="text-[#F02B35]">*</span>
          </label>
          <input
            id="inq-count"
            type="number"
            min="1"
            max="100"
            value={formData.participantCount}
            onChange={(e) => handleChange('participantCount', e.target.value)}
            className={`w-full bg-[#101114] border ${
              errors.participantCount ? 'border-[#F02B35]' : 'border-[#2D323B]'
            } rounded-xs px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F02B35]`}
          />
          {errors.participantCount && (
            <p className="text-[11px] text-[#F02B35] mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.participantCount}
            </p>
          )}
        </div>

        {/* Tanggal Rencana (Opsional) */}
        <div>
          <label htmlFor="inq-date" className="block text-xs font-heading font-semibold uppercase tracking-wider text-neutral-300 mb-1.5">
            Estimasi Tanggal <span className="text-neutral-500 font-normal">(Opsional)</span>
          </label>
          <input
            id="inq-date"
            type="text"
            value={formData.travelDate || ''}
            onChange={(e) => handleChange('travelDate', e.target.value)}
            placeholder="Contoh: Akhir November 2026"
            className="w-full bg-[#101114] border border-[#2D323B] rounded-xs px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F02B35]"
          />
        </div>

        {/* Level Pengalaman (Opsional) */}
        <div>
          <label htmlFor="inq-exp" className="block text-xs font-heading font-semibold uppercase tracking-wider text-neutral-300 mb-1.5">
            Level Pengalaman <span className="text-neutral-500 font-normal">(Opsional)</span>
          </label>
          <select
            id="inq-exp"
            value={formData.experienceLevel || ''}
            onChange={(e) => handleChange('experienceLevel', e.target.value)}
            className="w-full bg-[#101114] border border-[#2D323B] rounded-xs px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F02B35]"
          >
            <option value="Pemula Aktif">Pemula Aktif (Pertama kali mencoba)</option>
            <option value="Menengah">Menengah (Pernah mendaki / rafting sebelumnya)</option>
            <option value="Berpengalaman">Berpengalaman (Rutin aktivitas outdoor)</option>
            <option value="Ekstrem / Atlet">Mahir / Atletik</option>
          </select>
        </div>
      </div>

      {/* Catatan Khusus */}
      <div>
        <label htmlFor="inq-notes" className="block text-xs font-heading font-semibold uppercase tracking-wider text-neutral-300 mb-1.5">
          Catatan, Kebutuhan Khusus, atau Pertanyaan <span className="text-neutral-500 font-normal">(Opsional)</span>
        </label>
        <textarea
          id="inq-notes"
          rows={3}
          value={formData.notes || ''}
          onChange={(e) => handleChange('notes', e.target.value)}
          placeholder="Misal: kami butuh sewa tenda tambahan, ada anggota kelompok vegetarian, dsb."
          className="w-full bg-[#101114] border border-[#2D323B] rounded-xs px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F02B35]"
        />
      </div>

      {/* Consent Checkbox */}
      <div className="pt-2">
        <label className="flex items-start gap-2.5 cursor-pointer text-xs text-neutral-300">
          <input
            type="checkbox"
            checked={formData.consent}
            onChange={(e) => handleChange('consent', e.target.checked)}
            className="mt-0.5 rounded-xs border-[#2D323B] text-[#F02B35] focus:ring-[#F02B35] bg-[#101114]"
          />
          <span>
            Saya setuju dihubungi oleh tim NEKAT melalui WhatsApp untuk keperluan pembahasan rute, ketersediaan operator, dan estimasi biaya. Informasi yang diberikan hanya digunakan untuk menanggapi permintaan ini.
          </span>
        </label>
        {errors.consent && (
          <p className="text-[11px] text-[#F02B35] mt-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {errors.consent}
          </p>
        )}
      </div>

      {/* Action Button */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-neutral-400">
          * Konsultasi bebas biaya pra-komitmen. Tidak ada pemotongan biaya sebelum kesepakatan resmi.
        </div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          icon={isSubmitting ? undefined : user ? <Send className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
          className="w-full sm:w-auto min-w-[220px]"
        >
          {isSubmitting
            ? 'MEMPROSES...'
            : user
              ? 'KIRIM KONSULTASI KE WHATSAPP'
              : 'MASUK UNTUK MENGIRIM'}
        </Button>
      </div>

      {submitError && (
        <div className="p-3 rounded-xs bg-red-950/40 border border-red-800 text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      {submitSuccess && (
        <div className="p-3 rounded-xs bg-green-950/40 border border-green-800 text-green-300 text-xs flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
          <span>Konsultasi Anda sudah tersimpan. Silakan lanjutkan pesan di aplikasi WhatsApp atau gunakan draf yang muncul.</span>
        </div>
      )}
    </form>
  );
};
