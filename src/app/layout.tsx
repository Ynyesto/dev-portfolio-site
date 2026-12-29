import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import Script from "next/script";
import SiteHeader from "@/components/SiteHeader";
import FooterSocials from "@/components/FooterSocials";
import PointerGlow from "@/components/PointerGlow";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name,
  description: SITE.description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    url: SITE.url,
    title: SITE.name,
    description: SITE.description,
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://static.cloudflareinsights.com" />
        <link rel="dns-prefetch" href="https://static.cloudflareinsights.com" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {process.env.NEXT_PUBLIC_CF_BEACON_TOKEN ? (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            strategy="lazyOnload"
            data-cf-beacon={
              `{"token":"${process.env.NEXT_PUBLIC_CF_BEACON_TOKEN}"}` as unknown as string
            }
            defer
          />
        ) : null}
        <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none bg-grid" />
        <PointerGlow />
        <div className="min-h-screen flex flex-col">
          <SiteHeader />

          <main className="mx-auto max-w-5xl px-5 flex-1 w-full">{children}</main>

          <footer className="mt-20 border-t border-white/10">
            <div className="mx-auto max-w-5xl px-5 py-6 text-sm text-muted flex flex-wrap items-center justify-between gap-4">
              <span>© {new Date().getFullYear()} Antonio Rodríguez‑Ynyesto</span>
              <FooterSocials />
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
