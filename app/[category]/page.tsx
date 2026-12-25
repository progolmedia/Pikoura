import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPage } from "../components/category/categoryPage";
import { StaticPage } from "../components/page/staticPage";
import { getCategory, getPublishedPage, listPublishedByCategory, toCard } from "../lib/firestore";
import { shareMetadata, textExcerpt } from "../lib/seo";
import { DEFAULT_PAGES } from "../lib/defaultPages";
import { RETIRED } from "../lib/retired";
import type { CategoryPageData } from "../lib/types";

export const revalidate = 60;

type Props = { params: Promise<{ category: string }> };

const articlesIn = cache((slug: string) => listPublishedByCategory(slug));

const load = cache(async (slug: string) => {
  const cat = await getCategory(slug);
  if (cat && cat.visible) return { type: "category" as const, cat };
  // a page written in the admin wins; otherwise a built-in page such as /terms
  const page = (await getPublishedPage(slug)) ?? DEFAULT_PAGES[slug] ?? null;
  return page ? { type: "page" as const, page } : null;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const found = await load(category);
  if (!found) return {};

  if (found.type === "category") {
    const { cat } = found;
    const meta = shareMetadata({
      title: cat.title,
      description: cat.page.lede,
      path: `/${cat.slug}`,
      image: cat.image || cat.page.feature?.image,
    });
    // a category with no published articles yet is kept out of search results
    const articles = await articlesIn(category);
    return articles.length === 0 ? { ...meta, robots: { index: false, follow: true } } : meta;
  }

  const { page } = found;
  return shareMetadata({
    title: page.title,
    // a page with no description written uses the start of its own text
    description: page.description?.trim() || textExcerpt(page.bodyHtml),
    path: `/${page.slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { category } = await params;
  const found = await load(category);
  if (!found) notFound();

  if (found.type === "page") return <StaticPage page={found.page} />;

  const articles = await articlesIn(category);
  const counts: Record<string, number> = {};
  for (const a of articles) {
    if (a.subjectSlug) counts[a.subjectSlug] = (counts[a.subjectSlug] ?? 0) + 1;
  }

  return (
    <CategoryPage
      data={withoutOfflineLinks(found.cat.page, category, articles.map((a) => a.slug))}
      latest={articles.slice(0, 6).map(toCard)}
      counts={counts}
    />
  );
}
/**
 * The hand-picked parts of a category page (top picks, the featured story, subject cards)
 * without links to articles that are no longer published, so a drafted article never
 * leaves a dead or redirecting link behind. If the featured story is offline, the first
 * remaining pick takes its place.
 */
function withoutOfflineLinks(page: CategoryPageData, category: string, published: string[]): CategoryPageData {
  const live = new Set(published.map((slug) => `/${category}/${slug}`));
  const subjects = page.subjects.filter((s) => !(s.href in RETIRED));
  const subjectHrefs = new Set(subjects.map((s) => s.href));
  const ok = (href: string) =>
    !href.startsWith(`/${category}/`) || live.has(href) || subjectHrefs.has(href);

  const picks = page.picks.filter((p) => ok(p.href));
  let feature = page.feature;
  if (feature.title.trim() && !ok(feature.href)) {
    const next = picks.shift();
    feature = next
      ? { kicker: next.kicker, title: next.title, dek: "", score: "", image: "", href: next.href }
      : { ...feature, title: "" };
  }
  return { ...page, subjects, picks, feature };
}
