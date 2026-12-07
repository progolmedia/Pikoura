import type { Metadata } from "next";
import { DM_Sans, Newsreader } from "next/font/google";
import SiteFrame from "./components/layout/siteFrame";
import { GoogleAnalytics } from "@next/third-parties/google";
import { getActiveOffers, getSiteSettings, listCategories } from "./lib/firestore";
import { SITE_NAME, SITE_URL, shareImage } from "./lib/seo";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  axes: ["opsz"],
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  display: "swap",
});

const DESCRIPTION = "Independent reviews, comparisons and research to help you choose the products and services worth your time and money.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: DESCRIPTION,
    images: [{ url: shareImage(), alt: SITE_NAME }],
  },
  twitter: { card: "summary_large_image" },
  verification: { google: "R2mzbcH3GzzlaIlsN13Nx1hnU18Ve6vF_uTiTra5OjI" },
};

export const revalidate = 60;

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [site, offers, categories] = await Promise.all([
    getSiteSettings(),
    getActiveOffers(),
    listCategories().catch(() => []),
  ]);

  return (
    <html lang="en" className={`${dmSans.variable} ${newsreader.variable}`}>
      <head>
        {/* Google AdSense. A plain tag, because AdSense rejects the extra attribute next/script adds */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2104756866290520"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <SiteFrame
          navLinks={site?.navLinks ?? []}
          footerColumns={site?.footerColumns ?? []}
          footer={site?.footer}
          offers={offers}
          categorySlugs={categories.map((c) => c.slug)}
        >
          {process.env.NODE_ENV === "production" && <GoogleAnalytics gaId="G-7M4LGSKDJ4" />}
          {children}
        </SiteFrame>
      </body>
    </html>
  );
}