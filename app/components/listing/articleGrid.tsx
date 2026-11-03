"use client";

import { useState } from "react";
import ArticleTile from "../ui/articleTile";
import type { Article } from "../../lib/types";

const STEP = 12;

export default function ArticleGrid({ articles }: { articles: Article[] }) {
  const [shown, setShown] = useState(STEP);

  return (
    <>
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, shown).map((a) => (
          <li key={a.href}>
            <ArticleTile article={a} />
          </li>
        ))}
      </ul>
      {shown < articles.length && (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setShown((s) => s + STEP)}
            className="border border-ink px-8 py-3.5 text-[11px] font-bold tracking-[0.88px] uppercase"
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
}