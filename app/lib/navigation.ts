export interface NavItem {
  label: string;
  href: string;
}

export interface NavLink {
  label: string;
  href?: string;
  children?: NavItem[];
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

/** Main category links: used by the Header. */
export const NAV_LINKS: NavLink[] = [
  { label: "Health", href: "/health" },
  { label: "Gadgets", href: "/gadgets" },
  { label: "Beauty", href: "/beauty" },
  { label: "Meal Delivery", href: "/meal-delivery" },
  {
    label: "Other",
    children: [
      { label: "Home & Kitchen", href: "/home-kitchen" },
      { label: "Dental", href: "/dental" },
    ],
  },
];

/** Flat list for the footer's "Explore" column. */
export const EXPLORE_LINKS: NavItem[] = [
  { label: "Health", href: "/health" },
  { label: "Gadgets", href: "/gadgets" },
  { label: "Beauty", href: "/beauty" },
  { label: "Meal Delivery", href: "/meal-delivery" },
  { label: "Home & Kitchen", href: "/home-kitchen" },
  { label: "Dental", href: "/dental" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  { title: "Explore", links: EXPLORE_LINKS },
  {
    title: "Editorial",
    links: [
      { label: "How We Review", href: "/how-we-review" },
      { label: "Editorial Policy", href: "/editorial-policy" },
      // { label: "Medical Review", href: "/medical-review" },
      // { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
      // { label: "Corrections", href: "/corrections" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      // { label: "Our Team", href: "/team" },
      { label: "Contact", href: "/contact" },
      // { label: "Careers", href: "/careers" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];