import type { Metadata } from "next";
import { DM_Sans, Newsreader } from "next/font/google";
import Header from "./components/sections/header";
import { SiteOffer } from "./components/promo/siteOffer"
import Footer from "./components/sections/footer";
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
  title: {
    default: "The Brief",
    template: "%s | The Brief",
  },
  description:
    "Independent reviews, comparisons and research to help you choose the products and services worth your time and money.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${newsreader.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <SiteOffer />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
