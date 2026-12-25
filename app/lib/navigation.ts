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
/** The same menu without the links in `hide` (e.g. categories with nothing published yet). */
export function withoutLinks(links: NavLink[], hide: Set<string>): NavLink[] {
  return links
    .filter((l) => !l.href || !hide.has(l.href))
    .map((l) => (l.children ? { ...l, children: l.children.filter((c) => !hide.has(c.href)) } : l))
    .filter((l) => l.href || (l.children?.length ?? 0) > 0);
}

/** The same footer columns without the links in `hide`. */
export function footerWithoutLinks(columns: FooterColumn[], hide: Set<string>): FooterColumn[] {
  return columns.map((c) => ({ ...c, links: c.links.filter((l) => !hide.has(l.href)) }));
}

/**
 * Adds a link to the footer when no column has it yet, placed after `after` if that link is
 * there, otherwise at the end of the last column. Keeps pages such as Terms always reachable.
 */
export function ensureFooterLink(
  columns: FooterColumn[],
  link: { label: string; href: string; after?: string },
): FooterColumn[] {
  if (columns.length === 0 || columns.some((c) => c.links.some((l) => l.href === link.href))) return columns;
  const item = { label: link.label, href: link.href };
  const at = columns.findIndex((c) => c.links.some((l) => l.href === link.after));
  const target = at >= 0 ? at : columns.length - 1;
  return columns.map((c, i) => {
    if (i !== target) return c;
    const links = [...c.links];
    const pos = links.findIndex((l) => l.href === link.after);
    links.splice(pos >= 0 ? pos + 1 : links.length, 0, item);
    return { ...c, links };
  });
}
