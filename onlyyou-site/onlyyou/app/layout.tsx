import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = localFont({ src: "./fonts/archivo-black.woff2", weight: "400", variable: "--font-archivo", display: "swap" });
const inter = localFont({ src: "./fonts/inter-tight.woff2", weight: "100 900", variable: "--font-inter-tight", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { title: site.tagline, description: site.description, siteName: site.name, locale: "fr_FR", type: "website" },
  twitter: { card: "summary_large_image", title: site.tagline, description: site.description },
};

export const viewport: Viewport = { themeColor: "#0b0b0c", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${archivo.variable} ${inter.variable}`}>
      <body className="min-h-dvh flex flex-col antialiased">
        <header className="mx-auto w-full max-w-5xl px-5 pt-5 flex items-center justify-between">
          <Link href="/" className="font-display text-lg tracking-tight">
            Only<span className="text-acid">You</span>
          </Link>
          <a href={site.payUrl} className="text-sm font-semibold underline decoration-acid decoration-2 underline-offset-4">
            Commencer
          </a>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="mx-auto w-full max-w-5xl px-5 py-8 mt-16 border-t border-line text-sm text-mute flex flex-wrap gap-x-5 gap-y-2">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <Link href="/mentions-legales" className="hover:text-paper">Mentions légales</Link>
          <Link href="/cgv" className="hover:text-paper">CGV</Link>
          <Link href="/confidentialite" className="hover:text-paper">Confidentialité</Link>
        </footer>
      </body>
    </html>
  );
}
