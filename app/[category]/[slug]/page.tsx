import { cache } from "react";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { RETIRED } from "../../lib/retired";
import { GuidePage } from "../../components/guide/guidePage";
import ListingPage from "../../components/listing/listingPage";
import { ReviewPage } from "../../components/review/reviewPage";
import { RoundupPage } from "../../components/roundup/roundupPage";
import { shareMetadata } from "../../lib/seo";
import {
  getCategory,
  getPublishedArticle,
  listPublishedByCategory,
  toCard,
} from "../../lib/firestore";

export const revalidate = 60;

type Props = { params: Promise<{ category: string; slug: string }> };

const slugOfHref = (href: string) => href.split("/").filter(Boolean).pop() ?? "";

const load = cache(async (category: string, slug: string) => {
  const article = await getPublishedArticle(slug);
  if (article && article.categorySlug === category) return { type: "article" as const, article };

  // no article has this address, so it may be one of the category's subjects
  const cat = await getCategory(category);
  const subject = cat?.visible
    ? cat.page.subjects.find((s) => slugOfHref(s.href) === slug)
    : undefined;
  if (!cat || !subject) return null;

  const articles = (await listPublishedByCategory(category)).filter((a) => a.subjectSlug === slug);
  // a retired article's address that's also an empty subject goes to the redirect instead
  if (articles.length === 0 && `/${category}/${slug}` in RETIRED) return null;
  return { type: "subject" as const, cat, subject, articles };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const found = await load(category, slug);
  if (!found) return {};

  if (found.type === "subject") {
    return {
      ...shareMetadata({
        title: `${found.subject.title} · ${found.cat.title}`,
        description: found.subject.blurb,
        path: `/${category}/${slug}`,
        image: found.cat.image || found.cat.page.feature.image,
      }),
      robots: found.articles.length === 0 ? { index: false } : undefined,
    };
  }

  const a = found.article;
  return shareMetadata({
    title: a.seo?.title || a.title,
    description: a.seo?.description || a.excerpt,
    path: `/${a.categorySlug}/${a.slug}`,
    image: a.seo?.ogImage || a.image,
    type: "article",
    publishedTime: a.publishedAt ? new Date(a.publishedAt).toISOString() : undefined,
    modifiedTime: new Date(a.updatedAt).toISOString(),
  });
}

export default async function Page({ params }: Props) {
  const { category, slug } = await params;
  const found = await load(category, slug);
  if (!found) {
    // an article taken offline sends readers to the closest live page
    const to = RETIRED[`/${category}/${slug}`];
    if (to) redirect(to);
    notFound();
  }

  if (found.type === "subject") {
    const { cat, subject, articles } = found;
    return (
      <ListingPage
        crumbs={[
          { label: "Home", href: "/" },
          { label: cat.title, href: `/${cat.slug}` },
          { label: subject.title, href: subject.href },
        ]}
        eyebrow={cat.title}
        title={subject.title}
        description={subject.blurb}
        sections={[{ articles: articles.map(toCard) }]}
        emptyText="No articles in this subject yet. Check back soon."
      />
    );
  }

  const { article } = found;
  if (article.kind === "review" && article.reviewPage)
    return (
      <ReviewPage
        data={article.reviewPage}
        image={article.image}
        imageAlt={article.imageAlt}
        calculator={article.calculator}
      />
    );
  if (article.kind === "roundup" && article.roundupPage)
    return <RoundupPage data={article.roundupPage} calculator={article.calculator} />;
  return <GuidePage article={article} />;
}