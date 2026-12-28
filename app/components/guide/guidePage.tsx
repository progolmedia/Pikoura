import Image from "../ui/siteImage";
import Link from "next/link";
import type { ArticleDoc } from "../../lib/types";
import { tidyLinks } from "../../lib/links";
import ArticleCalculator from "../tools/articleCalculator";
import Avatar from "../ui/avatar";

export function GuidePage({ article }: { article: ArticleDoc }) {
  return (
    <article className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
        <p className="text-[11px] tracking-widest text-subtle uppercase">
          <Link href="/">Home</Link> /{" "}
          <Link href={`/${article.categorySlug}`}>
            {article.categorySlug.replace(/-/g, " ")}
          </Link>
        </p>

        <p className="mt-8 text-[11px] font-bold tracking-widest text-primary uppercase">
          {article.category}
        </p>
        <h1 className="mt-3 font-serif text-5xl leading-tight">{article.title}</h1>
        {article.excerpt && (
          <p className="mt-5 text-base leading-relaxed text-body">{article.excerpt}</p>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 text-xs text-subtle">
          <span className="flex items-center gap-3">
            <Avatar initials="PE" />
            <span>
              Written by{" "}
              <Link href="/about" className="text-ink underline-offset-2 hover:underline">
                Pikoura Editorial Team
              </Link>
            </span>
          </span>
          <span>
            {article.readTime}
            {article.updated ? ` · ${article.updated}` : ""}
          </span>
        </div>

        {article.image && (
          <div className="relative mt-8 aspect-video overflow-hidden bg-panel">
            <Image
              src={article.image}
              alt={article.imageAlt ?? ""}
              fill
              priority
              sizes="768px"
              className="object-cover"
            />
          </div>
        )}

        {article.bodyHtml ? (
          <div className="rich-text mt-10" dangerouslySetInnerHTML={{ __html: tidyLinks(article.bodyHtml) }} />
        ) : (
          <p className="mt-10 border-l-2 border-primary bg-panel px-4 py-3 text-sm text-body">
            This guide is being written. Check back soon.
          </p>
        )}

        <ArticleCalculator id={article.calculator} className="mt-14 border-t border-line pt-10" />
      </div>
    </article>
  );
}