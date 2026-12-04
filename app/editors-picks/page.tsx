import type { Metadata } from "next";
import ListingPage from "../components/listing/listingPage";
import { getHomepageConfig, listPublished, toCard } from "../lib/firestore";
import type { ArticleDoc } from "../lib/types";
import { shareMetadata } from "../lib/seo";

export const revalidate = 60;

export const metadata: Metadata = shareMetadata({
  title: "Editor's picks",
  description: "The stories our editors recommend, and everything else we have published lately.",
  path: "/editors-picks",
});

export default async function Page() {
  const [config, all] = await Promise.all([getHomepageConfig(), listPublished()]);

  const bySlug = new Map(all.map((a) => [a.slug, a]));
  const picks = (config?.editorsPicks ?? [])
    .map((slug) => bySlug.get(slug))
    .filter((a): a is ArticleDoc => !!a);
  const picked = new Set(picks.map((a) => a.slug));
  const rest = all.filter((a) => !picked.has(a.slug));

  return (
    <ListingPage
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Editor's picks", href: "/editors-picks" },
      ]}
      eyebrow="What matters now"
      title="Editor's picks"
      titleItalic="& latest stories"
      description="The stories our editors recommend right now, followed by everything else we have published."
      sections={[
        { heading: picks.length > 0 ? "Our current picks" : undefined, articles: picks.map(toCard) },
        { heading: picks.length > 0 ? "More from our editors" : undefined, articles: rest.map(toCard) },
      ]}
    />
  );
}