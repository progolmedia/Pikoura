import { DEFAULT_PAGES } from "./lib/defaultPages";
import type { MetadataRoute } from "next";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "./lib/firebase";

const SITE_URL = "https://www.pikoura.com";

// built fresh on every request, so drafted or deleted articles drop out straight away
export const dynamic = "force-dynamic";

interface Row {
  slug: string;
  updatedAt?: number;
  categorySlug?: string;
}

async function read(name: string, field: string, value: string | boolean): Promise<Row[]> {
  try {
    const snap = await getDocs(query(collection(db, name), where(field, "==", value)));
    // the address comes from the record's id, which is what the page itself looks up,
    // so the sitemap never lists an address that leads to "page not found"
    return snap.docs.map((d) => ({ ...(d.data() as Row), slug: d.id }));
  } catch {
    return [];
  }
}

// pages built in code rather than in the admin
const TOOLS = ["/tools/weight-loss-percentage-calculator"];

const date = (ms?: number) => (ms ? new Date(ms) : undefined);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, pages, categories] = await Promise.all([
    read("articles", "status", "published"),
    read("pages", "status", "published"),
    read("categories", "visible", true),
  ]);

  const newest = (rows: Row[]) => {
    const times = rows.map((r) => r.updatedAt ?? 0);
    return times.length > 0 ? date(Math.max(...times)) : undefined;
  };

  const categorySlugs = new Set(categories.map((c) => c.slug));

  return [
    { url: SITE_URL, lastModified: newest(articles) },
    ...TOOLS.map((path) => ({ url: `${SITE_URL}${path}` })),
    // empty categories are left out until they have a published article
    ...categories.filter((c) => articles.some((a) => a.categorySlug === c.slug)).map((c) => ({
      url: `${SITE_URL}/${c.slug}`,
      lastModified: newest(articles.filter((a) => a.categorySlug === c.slug)),
    })),
    ...articles.map((a) => ({
      url: `${SITE_URL}/${a.categorySlug}/${a.slug}`,
      lastModified: date(a.updatedAt),
    })),
    // a page that shares its address with a category is skipped, since the category wins
    ...pages
      .filter((p) => !categorySlugs.has(p.slug))
      .map((p) => ({
        url: `${SITE_URL}/${p.slug}`,
        lastModified: date(p.updatedAt),
      })),
    // built-in pages not yet written in the admin
    ...Object.values(DEFAULT_PAGES)
      .filter((d) => !categorySlugs.has(d.slug) && !pages.some((p) => p.slug === d.slug))
      .map((d) => ({ url: `${SITE_URL}/${d.slug}`, lastModified: date(d.updatedAt) })),
  ];
}