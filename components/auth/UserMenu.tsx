'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { signOut as firebaseSignOut } from 'firebase/auth';
import { firebaseAuth } from '@/lib/firebase';
import { LogIn, LogOut, ShieldCheck, ChevronDown } from 'lucide-react';
import type { SessionUser } from '@/types';

interface UserMenuProps {
  user: SessionUser | null;
  /** Tampilan penuh untuk drawer mobile. */
  fullWidth?: boolean;
}

/** Tombol "Masuk" (belum login) atau avatar + menu (sudah login). */
export function UserMenu({ user, fullWidth = false }: UserMenuProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const handleSignOut = async () => {
    setOpen(false);
    if (firebaseAuth) {
      await firebaseSignOut(firebaseAuth).catch(() => {});
    }
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    router.push('/');
    router.refresh();
  };

  if (!user) {
    return (
      <a
        href="/login"
        className={`inline-flex items-center justify-center gap-1.5 text-xs font-heading font-semibold uppercase tracking-wider px-3.5 py-2 rounded-sm border-2 border-[#2D323B] text-[#F5F3EE] hover:border-[#F02B35] hover:text-white transition-colors ${
          fullWidth ? 'w-full py-3' : ''
        }`}
      >
        <LogIn className="w-4 h-4" /> Masuk
      </a>
    );
  }

  const initial = (user.name || user.email).charAt(0).toUpperCase();

  return (
    <div ref={ref} className={`relative ${fullWidth ? 'w-full' : ''}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`inline-flex items-center gap-2 px-2 py-1.5 rounded-sm hover:bg-white/5 focus:outline-none focus:ring-1 focus:ring-[#F02B35] ${
          fullWidth ? 'w-full' : ''
        }`}
      >
        {user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.image} alt="" className="w-7 h-7 rounded-full object-cover" referrerPolicy="no-referrer" />
        ) : (
          <span className="w-7 h-7 rounded-full bg-[#D7FF3F] text-[#101114] font-bold text-sm flex items-center justify-center">
            {initial}
          </span>
        )}
        <span className="text-xs text-[#F5F3EE] max-w-[120px] truncate">{user.name || user.email}</span>
        <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-56 bg-[#17191E] border border-[#2D323B] rounded-sm shadow-xl shadow-black/40 py-1 z-50"
        >
          <div className="px-3 py-2 border-b border-[#2D323B]">
            <p className="text-sm text-white truncate">{user.name}</p>
            <p className="text-[11px] text-neutral-400 truncate">{user.email}</p>
          </div>
          {user.role === 'admin' && (
            <a
              href="/admin"
              role="menuitem"
              className="flex items-center gap-2 px-3 py-2 text-sm text-[#F5F3EE] hover:bg-white/5"
            >
              <ShieldCheck className="w-4 h-4 text-[#D7FF3F]" /> Halaman Admin
            </a>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#F5F3EE] hover:bg-white/5"
          >
            <LogOut className="w-4 h-4 text-[#F02B35]" /> Keluar
          </button>
        </div>
      )}
    </div>
  );
}
