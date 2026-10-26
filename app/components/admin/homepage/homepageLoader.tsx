"use client";

import { useEffect, useState } from "react";
import { listArticles } from "../../../lib/admin/articles";
import { listAllCategories } from "../../../lib/admin/categories";
import { getHomepageDoc } from "../../../lib/admin/homepage";
import type { ArticleDoc, CategoryDoc, HomepageConfig } from "../../../lib/types";
import HomepageForm from "./homepageForm";

interface Data {
  config: HomepageConfig;
  articles: ArticleDoc[];
  categories: CategoryDoc[];
}

export default function HomepageLoader() {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getHomepageDoc(), listArticles(), listAllCategories()])
      .then(([config, articles, categories]) => setData({ config, articles, categories }))
      .catch(() => setError("Could not load the homepage settings."));
  }, []);

  if (error) return <p role="alert" className="text-sm">{error}</p>;
  if (!data) return <p className="text-sm text-subtle">Loading…</p>;

  return (
    <HomepageForm
      initial={data.config}
      articles={data.articles}
      categories={data.categories}
    />
  );
}