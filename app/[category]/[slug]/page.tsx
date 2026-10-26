import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReviewPage } from "../../components/review/reviewPage";
import { RoundupPage } from "../../components/roundup/roundupPage";
import { GuidePage } from "../../components/guide/guidePage";
import { getPublishedArticle } from "../../lib/firestore";

export const revalidate = 60;

type Props = { params: Promise<{ category: string; slug: string }> };

const load = cache(async (category: string, slug: string) => {
  const article = await getPublishedArticle(slug);
  return article && article.categorySlug === category ? article : null;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const a = await load(category, slug);
  if (!a) return {};
  const og = a.seo?.ogImage ?? a.image;
  return {
    title: a.seo?.title ?? a.title,
    description: a.seo?.description ?? a.excerpt,
    openGraph: og ? { images: [og] } : undefined,
  };
}

export default async function Page({ params }: Props) {
  const { category, slug } = await params;
  const article = await load(category, slug);
  if (!article) notFound();

  if (article.kind === "review" && article.reviewPage)
    return <ReviewPage data={article.reviewPage} />;
  if (article.kind === "roundup" && article.roundupPage)
    return <RoundupPage data={article.roundupPage} />;
  return <GuidePage article={article} />;
}