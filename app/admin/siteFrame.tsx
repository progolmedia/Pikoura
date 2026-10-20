"use client";

import { usePathname } from "next/navigation";
import Header from "../components/sections/header";
import Footer from "../components/sections/footer";
import { SiteOffer } from "../components/promo/siteOffer";

export default function SiteFrame({ children }: { children: React.ReactNode }) {
  const desk = usePathname().startsWith("/admin");
  if (desk) return <>{children}</>;
  return (
    <>
      <Header />
      <SiteOffer />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}