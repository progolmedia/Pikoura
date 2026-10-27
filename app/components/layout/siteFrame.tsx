"use client";

import { usePathname } from "next/navigation";
import Header from "../sections/header";
import Footer from "../sections/footer";
import { SiteOffer } from "../promo/siteOffer";
import type { FooterColumn, FooterContent, NavLink, OfferDoc } from "../../lib/types";

const BARE_ROUTES = ["/admin", "/login"];

interface Props {
  children: React.ReactNode;
  navLinks: NavLink[];
  footerColumns: FooterColumn[];
  footer?: FooterContent;
  offers: OfferDoc[];
  categorySlugs: string[];
}

export default function SiteFrame({
  children,
  navLinks,
  footerColumns,
  footer,
  offers,
  categorySlugs,
}: Props) {
  const pathname = usePathname();
  const bare = BARE_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`));

  if (bare) return <>{children}</>;

  return (
    <>
      <Header links={navLinks} />
      <main className="flex-1">{children}</main>
      <Footer columns={footerColumns} content={footer} />
      <SiteOffer offers={offers} categorySlugs={categorySlugs} />
    </>
  );
}