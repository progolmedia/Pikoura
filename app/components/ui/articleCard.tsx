import Image from "./siteImage";
import Link from "next/link";
import type { Article } from "../../lib/types";

interface ArticleCardProps {
  article: Article;
  /** "featured" = big card with image on top. "compact" = small row. */
  variant?: "featured" | "compact";
}

function Rating({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-[5px]">
      <span
        className="text-[9px] leading-[13.5px] tracking-[0.45px] text-rating"
        aria-hidden
      >
        {"★".repeat(Math.round(value))}
      </span>
      <span className="text-[11px] font-bold leading-[16.5px] text-subtle">
        {value.toFixed(1)}
      </span>
      <span className="text-[11px] leading-[16.5px] text-subtle">/5</span>
    </div>
  );
}

export default function ArticleCard({
  article,
  variant = "compact",
}: ArticleCardProps) {
  if (variant === "featured") {
    return (
      <Link href={article.href} className="group block">
        <div className="relative aspect-video overflow-hidden bg-panel">
          {article.image && (
            <Image
              src={article.image}
              alt={article.imageAlt ?? ""}
              fill
              priority
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          )}
          {article.badge && (
            <span className="absolute bottom-0 left-0 bg-ink px-[13px] py-[9px] text-[9px] font-bold uppercase leading-[13.5px] tracking-[1.08px] text-white">
              {article.badge}
            </span>
          )}
        </div>

        <div className="pt-[23px]">
          <p className="h-6 pt-[6.5px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.5px] text-primary">
            {article.category}
          </p>
          <h3 className="max-w-[780px] pt-2 font-serif text-[28px] font-medium leading-[30px] tracking-[-0.035em] text-ink group-hover:underline lg:text-[32.97px] lg:leading-[33.96px]">
            {article.title}
          </h3>
          {article.excerpt && (
            <p className="max-w-[700px] pt-[13px] text-base leading-[26.4px] text-subtle">
              {article.excerpt}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-x-[17px] gap-y-1 text-[10px] leading-[15px] text-subtle">
            {article.rating !== undefined && <Rating value={article.rating} />}
            {article.updated && <span>{article.updated}</span>}
            <span>{article.readTime}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={article.href}
      className="group grid grid-cols-[150px_1fr] gap-5 border-b border-line py-5"
    >
      <div className="relative h-[112px] overflow-hidden bg-panel">
        {article.image && (
          <Image
            src={article.image}
            alt={article.imageAlt ?? ""}
            fill
            sizes="150px"
            className="object-cover"
          />
        )}
      </div>
      <div className="min-w-0">
        <p className="h-6 pt-[6.5px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.5px] text-ink">
          {article.category}
        </p>
        <h4 className="pt-[7px] font-serif text-[23px] font-medium leading-[25.3px] text-ink group-hover:underline">
          {article.title}
        </h4>
        <div className="flex flex-wrap gap-x-[17px] pt-[18px] text-[10px] leading-[15px] text-subtle">
          <span>{article.readTime}</span>
          {article.author && <span>{article.author}</span>}
        </div>
      </div>
    </Link>
  );
}