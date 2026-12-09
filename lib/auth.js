import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';
import bcrypt from 'bcryptjs';
import { query } from '@/lib/db';

/**
 * Login NEKAT pakai Auth.js (next-auth v5), tanpa Firebase.
 * - Email + password: akun dibuat lewat POST /api/register, password di-hash bcrypt.
 * - Google: aktif otomatis kalau AUTH_GOOGLE_ID dan AUTH_GOOGLE_SECRET diisi di .env.local.
 * Semua akun disimpan di tabel `users` PostgreSQL. Sesi disimpan di cookie JWT terenkripsi.
 */
export const googleEnabled = Boolean(
  process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
);

const providers = [
  Credentials({
    credentials: {
      email: { label: 'Email', type: 'email' },
      password: { label: 'Password', type: 'password' },
    },
    async authorize(credentials) {
      const email = String(credentials?.email ?? '').trim().toLowerCase();
      const password = String(credentials?.password ?? '');
      if (!email || !password) return null;

      const rows = await query(
        'SELECT id, name, email, image, password_hash FROM users WHERE email = $1',
        [email]
      );
      const user = rows[0];
      // Akun Google-only tidak punya password_hash.
      if (!user?.password_hash) return null;

      const valid = await bcrypt.compare(password, user.password_hash);
      if (!valid) return null;

      return { id: String(user.id), name: user.name, email: user.email, image: user.image };
    },
  }),
];

if (googleEnabled) providers.push(Google);

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers,
  pages: { signIn: '/login' },
  session: { strategy: 'jwt' },
  trustHost: true,
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider !== 'google') return true;
      if (!profile?.email || profile.email_verified === false) return false;

      // Simpan / perbarui akun Google di tabel users.
      const rows = await query(
        `INSERT INTO users (name, email, image, provider)
         VALUES ($1, $2, $3, 'google')
         ON CONFLICT (email) DO UPDATE SET image = EXCLUDED.image
         RETURNING id`,
        [profile.name || profile.email, profile.email.toLowerCase(), profile.picture ?? null]
      );
      user.id = String(rows[0].id);
      return true;
    },

    async jwt({ token, user }) {
      if (user?.id) token.uid = user.id;
      if (!token.uid) return token;

      // Baca role dari DB setiap kali, supaya perubahan role di pgAdmin langsung berlaku.
      const rows = await query('SELECT role FROM users WHERE id = $1', [token.uid]);
      if (!rows[0]) return null; // akun dihapus -> sesi berakhir
      token.role = rows[0].role;
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.uid;
        session.user.role = token.role;
      }
      return session;
    },
  },
});

/** Data user yang aman dikirim ke komponen client. */
export async function getCurrentUser() {
  const session = await auth();
  if (!session?.user?.id) return null;
  const { id, name, email, image, role } = session.user;
  return { id, name: name ?? '', email: email ?? '', image: image ?? null, role: role ?? 'user' };
}
