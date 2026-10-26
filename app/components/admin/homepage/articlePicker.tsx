"use client";

import type { ArticleDoc } from "../../../lib/types";
import { inputClass } from "../ui/field";

interface Props {
  articles: ArticleDoc[];
  value: string;
  onChange: (slug: string) => void;
}

export default function ArticlePicker({ articles, value, onChange }: Props) {
  const published = articles.filter((a) => a.status === "published");
  const selected = articles.find((a) => a.slug === value);
  const unavailable = !!value && selected?.status !== "published";

  const groups = new Map<string, ArticleDoc[]>();
  for (const a of published) {
    const list = groups.get(a.categorySlug) ?? [];
    list.push(a);
    groups.set(a.categorySlug, list);
  }

  return (
    <div>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
        <option value="">Choose an article…</option>
        {unavailable && (
          <option value={value}>
            {selected?.title ?? value} ({selected ? selected.status : "missing"})
          </option>
        )}
        {Array.from(groups.entries()).map(([category, list]) => (
          <optgroup key={category} label={category.replace(/-/g, " ")}>
            {list.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.title}
              </option>
            ))}
          </optgroup>
        ))}
      </select>

      {unavailable && (
        <p className="mt-1.5 text-xs text-accent-rose">
          {selected
            ? "This article isn't published, so it won't show on the homepage."
            : "This article no longer exists, so its spot is skipped on the homepage."}
        </p>
      )}
    </div>
  );
}