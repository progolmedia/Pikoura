import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ListingPage from "../../components/listing/listingPage";
import { getCategory, listPublishedByCategory, toCard } from "../../lib/firestore";
import { shareMetadata } from "../../lib/seo";

export const revalidate = 60;

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = await getCategory(category);
  return cat
    ? shareMetadata({
        title: `All ${cat.title} reviews & guides`,
        description: `Every review, comparison and guide we have published in ${cat.title}.`,
        path: `/${cat.slug}/all`,
        image: cat.image || cat.page.feature?.image,
      })
    : {};
}

export default async function Page({ params }: Props) {
  const { category } = await params;
  const cat = await getCategory(category);
  if (!cat || !cat.visible) notFound();

  const articles = await listPublishedByCategory(category);

  return (
    <ListingPage
      crumbs={[
        { label: "Home", href: "/" },
        { label: cat.title, href: `/${cat.slug}` },
        { label: "All", href: `/${cat.slug}/all` },
      ]}
      eyebrow={cat.title}
      title={`All ${cat.title}`}
      titleItalic="reviews & guides"
      description={cat.page.lede}
      sections={[{ articles: articles.map(toCard) }]}
    />
  );
}