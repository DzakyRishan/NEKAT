'use client';

import React, { useState } from 'react';

interface ReviewAvatarProps {
  name: string;
  photo: string | null;
  size?: number;
}

/** Foto profil akun; jika tidak ada atau gagal dimuat, tampilkan inisial. */
export const ReviewAvatar: React.FC<ReviewAvatarProps> = ({ name, photo, size = 34 }) => {
  const [broken, setBroken] = useState(false);
  const initial = (name || '?').charAt(0).toUpperCase();
  const dim = { width: size, height: size };

  if (photo && !broken) {
    return (
      // Foto profil Google: domainnya bisa berubah, jadi pakai <img> biasa,
      // bukan next/image (tidak perlu didaftarkan di remotePatterns).
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photo}
        alt=""
        onError={() => setBroken(true)}
        referrerPolicy="no-referrer"
        className="rounded-full object-cover shrink-0"
        style={dim}
      />
    );
  }

  return (
    <span
      className="rounded-full bg-[#D7FF3F] text-[#101114] font-bold flex items-center justify-center shrink-0"
      style={{ ...dim, fontSize: size * 0.45 }}
    >
      {initial}
    </span>
  );
};
