import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { COL, SETTINGS } from "../firestore/paths";
import { clean } from "../firestore/utils";
import { DEFAULT_FOOTER } from "../siteDefaults";
import type { NavItem, NavLink, SiteSettings } from "../types";

export async function getSiteSettingsDoc(): Promise<SiteSettings> {
  const snap = await getDoc(doc(db, COL.settings, SETTINGS.site));
  const d = snap.exists() ? (snap.data() as Partial<SiteSettings>) : {};
  return {
    navLinks: d.navLinks ?? [],
    footerColumns: d.footerColumns ?? [],
    trending: d.trending ?? [],
    footer: { ...DEFAULT_FOOTER, ...d.footer },
  };
}

const valid = (l: NavItem) => !!l.label.trim() && !!l.href.trim();
const tidy = (l: NavItem): NavItem => ({ label: l.label.trim(), href: l.href.trim() });

/** Tidies the form data, writes it, and returns exactly what was saved. */
export async function saveSiteSettings(input: SiteSettings): Promise<SiteSettings> {
  const f = input.footer ?? DEFAULT_FOOTER;

  const next: SiteSettings = {
    navLinks: input.navLinks
      .map((n): NavLink =>
        n.children !== undefined
          ? { label: n.label.trim(), children: n.children.filter(valid).map(tidy) }
          : { label: n.label.trim(), href: (n.href ?? "").trim() },
      )
      .filter((n) => n.label && (n.children ? n.children.length > 0 : !!n.href)),
    footerColumns: input.footerColumns
      .map((c) => ({ title: c.title.trim(), links: c.links.filter(valid).map(tidy) }))
      .filter((c) => c.title && c.links.length > 0),
    trending: input.trending
      .filter((t) => t.text.trim())
      .map((t) => ({ text: t.text.trim(), href: t.href.trim() || "/" })),
    footer: {
      tagline: f.tagline.trim(),
      copyright: f.copyright.trim(),
      disclaimer: f.disclaimer.trim(),
      region: f.region.trim(),
    },
  };

  await setDoc(doc(db, COL.settings, SETTINGS.site), clean(next));
  return next;
}