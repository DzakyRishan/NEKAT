import type { Metadata, Viewport } from 'next';
import { Oswald, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NEKAT — Paket Wisata Ekstrem & Adventure Indonesia',
  description: 'Jelajahi petualangan ekstrem Indonesia bersama NEKAT. Temukan inspirasi pendakian, arung jeram, paralayang, surfing, dan pengalaman outdoor yang menantang.',
  keywords: [
    'wisata ekstrem Indonesia',
    'paket petualangan Indonesia',
    'pendakian gunung',
    'arung jeram',
    'paralayang',
    'surfing Mentawai',
    'NEKAT adventure',
    'outdoor tour Indonesia',
  ],
  authors: [{ name: 'NEKAT Outdoor Adventure' }],
  openGraph: {
    title: 'NEKAT — Paket Wisata Ekstrem & Adventure Indonesia',
    description: 'Jelajahi petualangan ekstrem Indonesia bersama NEKAT. Uji Nyali. Jelajahi Indonesia.',
    type: 'website',
    locale: 'id_ID',
    siteName: 'NEKAT',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEKAT — Paket Wisata Ekstrem & Adventure Indonesia',
    description: 'Uji Nyali. Jelajahi Indonesia. Temukan petualangan outdoor menantang di nusantara.',
  },
};

export const viewport: Viewport = {
  themeColor: '#101114',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${oswald.variable} ${plusJakartaSans.variable}`}>
      <body className="bg-[#101114] text-[#F5F3EE] antialiased min-h-screen selection:bg-[#F02B35] selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
