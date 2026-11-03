import Link from "next/link";
import ArticleGrid from "./articleGrid";
import type { Article, Crumb } from "../../lib/types";

interface Section {
  heading?: string;
  articles: Article[];
}

interface Props {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  titleItalic?: string;
  description?: string;
  sections: Section[];
  emptyText?: string;
}

export default function ListingPage({
  crumbs,
  eyebrow,
  title,
  titleItalic,
  description,
  sections,
  emptyText = "Nothing has been published here yet. Check back soon.",
}: Props) {
  const total = sections.reduce((n, s) => n + s.articles.length, 0);

  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 md:px-6">
        <p className="text-[11px] tracking-widest text-subtle uppercase">
          {crumbs.map((crumb, i) => (
            <span key={crumb.href}>
              {i > 0 && " / "}
              <Link href={crumb.href}>{crumb.label}</Link>
            </span>
          ))}
        </p>

        <div className="mt-8 flex items-center justify-between gap-4 border-y border-ink py-3 text-[11px] tracking-widest uppercase">
          <span>{eyebrow}</span>
          <span className="text-subtle">
            {total} {total === 1 ? "story" : "stories"}
          </span>
        </div>

        <h1 className="mt-10 max-w-4xl font-serif text-5xl leading-none md:text-7xl">
          {title}
          {titleItalic && (
            <>
              {" "}
              <span className="text-primary italic">{titleItalic}</span>
            </>
          )}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-body">{description}</p>
        )}

        {total === 0 ? (
          <p className="mt-14 border-l-2 border-primary bg-panel px-4 py-3 text-sm text-body">
            {emptyText}
          </p>
        ) : (
          sections
            .filter((s) => s.articles.length > 0)
            .map((s, i) => (
              <div key={i} className="mt-14">
                {s.heading && (
                  <h2 className="mb-8 border-b border-line pb-3 font-serif text-3xl">{s.heading}</h2>
                )}
                <ArticleGrid articles={s.articles} />
              </div>
            ))
        )}
      </div>
    </section>
  );
}