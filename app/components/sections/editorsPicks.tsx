"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import ArticleCard from "../ui/articleCard";
import SectionHeading from "../ui/sectionHeading";
import { EDITORS_PICKS } from "../../lib/articles";
import { db } from "../../lib/firebase";
import type { Article } from "../../lib/types";

export default function EditorsPicks() {
  const [items, setItems] = useState<Article[] | null>(null);

  useEffect(() => {
    return onSnapshot(query(collection(db, "articles"), orderBy("order")), (snap) => {
      const picks = snap.docs
        .map((doc) => doc.data())
        .filter((article) => article.placement === "editors-pick")
        .map((article) => ({
          href: article.href,
          category: article.category,
          title: article.title,
          excerpt: article.excerpt,
          image: article.image,
          readTime: article.readTime,
          author: article.author,
        }));
      setItems(picks);
    });
  }, []);

  const list = items && items.length > 0 ? items : EDITORS_PICKS;
  const [featured, ...rest] = list;
  if (!featured) return null;

  return (
    <section className="mx-auto max-w-[1099px] px-3.5 pt-16 pb-20 lg:px-5 lg:pt-[88px] lg:pb-[110px]">
      <SectionHeading eyebrow="What matters now" title="Editor's picks" index="01" href="/editors-picks" />
      <div className="grid gap-10 pt-[34px] lg:grid-cols-[3fr_2fr] lg:gap-[46px]">
        <ArticleCard article={featured} variant="featured" />
        <div className="border-t border-line">
          {rest.map((article) => (
            <ArticleCard key={article.href} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}