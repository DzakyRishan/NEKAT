import type { DefaultSession } from 'next-auth';

// Tambahan field di session.user yang diisi lib/auth.js (callback session).
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: 'user' | 'admin';
    } & DefaultSession['user'];
  }
}
