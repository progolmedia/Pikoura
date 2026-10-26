"use client";

import { useEffect, useState } from "react";
import { getArticleDoc } from "../../../lib/admin/articles";
import type { ArticleDoc } from "../../../lib/types";
import ArticleForm from "./articleForm";

export default function ArticleEditor({ slug }: { slug: string }) {
  const [article, setArticle] = useState<ArticleDoc | null | undefined>(undefined);

  useEffect(() => {
    getArticleDoc(slug).then(setArticle).catch(() => setArticle(null));
  }, [slug]);

  if (article === undefined) return <p className="text-sm text-subtle">Loading…</p>;
  if (article === null) return <p className="text-sm">That article was not found.</p>;
  return <ArticleForm initial={article} />;
}