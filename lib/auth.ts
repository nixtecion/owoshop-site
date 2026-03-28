import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "E-posta", type: "email" },
        password: { label: "Şifre", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const user = await prisma.user.findUnique({
          where: { email: credentials.email.trim().toLowerCase() },
        });
        if (!user || user.isBanned) return null;
        const ok = await bcrypt.compare(credentials.password, user.passwordHash);
        if (!ok) return null;
        const role = user.role === "ADMIN" ? "ADMIN" : "USER";
        return {
          id: user.id,
          email: user.email,
          name: user.name ?? undefined,
          role,
          balance: user.balance,
          isBanned: user.isBanned,
        };
      },
    }),
  ],
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  callbacks: {
    async jwt({ token, user, trigger }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.balance = user.balance;
        token.isBanned = user.isBanned;
      }
      if (token.id && (trigger === "update" || !user)) {
        const fresh = await prisma.user.findUnique({
          where: { id: token.id as string },
        });
        if (fresh) {
          token.role = fresh.role === "ADMIN" ? "ADMIN" : "USER";
          token.balance = fresh.balance;
          token.isBanned = fresh.isBanned;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role;
        session.user.balance = token.balance as number;
        session.user.isBanned = token.isBanned as boolean;
      }
      return session;
    },
  },
  pages: { signIn: "/giris" },
};
