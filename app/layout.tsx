import type { Metadata } from "next";
import { DM_Sans, Newsreader } from "next/font/google";
import SiteFrame from "./components/layout/siteFrame";
import { GoogleAnalytics } from "@next/third-parties/google";
import { getActiveOffers, getSiteSettings, listCategories } from "./lib/firestore";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pikoura.com"),
  alternates: { canonical: "./" },
  title: { default: "Pikoura", template: "%s | Pikoura" },
  description:
    "Independent reviews, comparisons and research to help you choose the products and services worth your time and money.",
  verification: {
    google: "R2mzbcH3GzzlaIlsN13Nx1hnU18Ve6vF_uTiTra5OjI",
  },
  icons: {
    icon: "/logo-light.png",
    shortcut: "/logo-light.png",
    apple: "/logo-light.png",
  },
  openGraph: {
    images: [
      {
        url: "/logo-light.png",
        width: 1200,
        height: 630,
        alt: "Pikoura",
      },
    ],
  },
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