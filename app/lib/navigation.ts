export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

/** Main category links: used by the Header and the footer's "Explore" column. */
export const NAV_LINKS: NavItem[] = [
  { label: "Health", href: "/health" },
  { label: "Gadgets", href: "/gadgets" },
  { label: "Beauty", href: "/beauty" },
  { label: "Meal Delivery", href: "/meal-delivery" },
  { label: "Home & Kitchen", href: "/home-kitchen" },
  { label: "Dental", href: "/dental" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  { title: "Explore", links: NAV_LINKS },
  {
    title: "Editorial",
    links: [
      { label: "How We Review", href: "/how-we-review" },
      { label: "Editorial Policy", href: "/editorial-policy" },
      { label: "Medical Review", href: "/medical-review" },
      { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
      { label: "Corrections", href: "/corrections" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Our Team", href: "/team" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];