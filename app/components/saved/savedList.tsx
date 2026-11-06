"use client";

import { useEffect, useState } from "react";
import ListingPage from "../listing/listingPage";
import { getPublishedArticle, toCard } from "../../lib/firestore";
import { useSavedSlugs } from "../../lib/saved";
import type { Article } from "../../lib/types";

export default function SavedList() {
  const slugs = useSavedSlugs();
  const [articles, setArticles] = useState<Article[] | null>(null);

  useEffect(() => {
    let live = true;
    Promise.all(slugs.map((s) => getPublishedArticle(s))).then((list) => {
      if (live) setArticles(list.flatMap((a) => (a ? [toCard(a)] : [])));
    });
    return () => {
      live = false;
    };
  }, [slugs]);

  if (articles === null) {
    return <p className="mx-auto max-w-6xl px-4 py-20 text-sm text-subtle md:px-6">Loading…</p>;
  }

  return (
    <ListingPage
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Saved", href: "/saved" },
      ]}
      eyebrow="Saved on this device"
      title="Your saved"
      titleItalic="reviews"
      description="Reviews you pressed Save on. They're kept in this browser only. To remove one, open it and press Saved again."
      sections={[{ articles }]}
      emptyText="You haven't saved anything yet. Press Save on a review and it will appear here."
    />
  );
}