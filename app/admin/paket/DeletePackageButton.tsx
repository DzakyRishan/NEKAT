'use client';

import { deletePackage } from '../actions';

/** Tombol hapus paket dengan konfirmasi browser. */
export function DeletePackageButton({ id, name }: { id: string; name: string }) {
  return (
    <form
      action={deletePackage}
      onSubmit={(e) => {
        if (!window.confirm(`Hapus paket "${name}"? Tindakan ini tidak bisa dibatalkan.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="px-2.5 py-1 text-[11px] uppercase tracking-wider border border-[#2D323B] rounded-xs text-[#ff8a90] hover:border-[#F02B35]"
      >
        Hapus
      </button>
    </form>
  );
}
