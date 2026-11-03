import Link from "next/link";
import SiteImage from "./siteImage";
import type { Article } from "../../lib/types";

export default function ArticleTile({ article }: { article: Article }) {
  return (
    <Link href={article.href} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-panel">
        {article.image && (
          <SiteImage
            src={article.image}
            alt={article.imageAlt ?? ""}
            fill
            sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        {article.badge && (
          <span className="absolute bottom-0 left-0 bg-ink px-[13px] py-[9px] text-[9px] leading-[13.5px] font-bold tracking-[1.08px] text-white uppercase">
            {article.badge}
          </span>
        )}
      </div>

      <p className="pt-4 text-[10px] leading-[15px] font-bold tracking-[1.5px] text-primary uppercase">
        {article.category}
      </p>
      <h3 className="pt-1.5 font-serif text-[25px] leading-[27px] font-medium text-ink group-hover:underline">
        {article.title}
      </h3>
      {article.excerpt && (
        <p className="line-clamp-3 pt-2.5 text-sm leading-relaxed text-subtle">{article.excerpt}</p>
      )}
      <p className="pt-3 text-[10px] leading-[15px] text-subtle">
        {article.readTime}
        {article.updated ? ` · ${article.updated}` : ""}
      </p>
    </Link>
  );
}