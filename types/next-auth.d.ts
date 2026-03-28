import type { DefaultSession } from "next-auth";

export type AppRole = "USER" | "ADMIN";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: AppRole;
      balance: number;
      isBanned: boolean;
    } & DefaultSession["user"];
  }

  interface User {
    role: AppRole;
    balance: number;
    isBanned: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: AppRole;
    balance: number;
    isBanned: boolean;
  }
}
