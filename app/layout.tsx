import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { getServerSession } from "next-auth/next";
import "./globals.css";
import { authOptions } from "@/lib/auth";
import { Providers } from "@/components/Providers";
import { CopyProtection } from "@/components/CopyProtection";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DiscordFloatingButton } from "@/components/DiscordFloatingButton";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

/** Canlı: https://owoshop.com.tr — yerelde .env ile localhost kullan */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.NEXTAUTH_URL ||
  "https://owoshop.com.tr";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "owoshop//tr — Dijital anahtar & bakiye mağazası",
  description:
    "Dijital anahtar ve lisans ürünleri. Bakiye tabanlı, premium mavi-beyaz mağaza deneyimi.",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteUrl,
    siteName: "owoshop//tr",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);
  const isAdmin = session?.user?.role === "ADMIN";
  const copyShield = !isAdmin;

  return (
    <html lang="tr" className={copyShield ? "copy-protection" : undefined}>
      <body className={`${jakarta.variable} ${outfit.variable} font-sans`}>
        <Providers>
          <CopyProtection enabled={copyShield} />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 py-10 text-slate-900 antialiased sm:px-6 lg:px-8 lg:py-16">
              {children}
            </main>
            <Footer />
            <DiscordFloatingButton />
          </div>
        </Providers>
      </body>
    </html>
  );
}
