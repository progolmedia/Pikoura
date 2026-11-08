import Image from "../ui/siteImage";
import Link from "next/link";
import SectionHeading from "../ui/sectionHeading";
import TextLink from "../ui/textLink";
import { ACCENT_TEXT, type Accent } from "../../lib/accents";
import type { Article, MagazineSectionData } from "../../lib/types";
import { SHOW_NUMBERS } from "@/app/lib/display";

interface SideArticleProps {
  article: Article;
  number: string;
  accent: Accent;
}

/** One of the two small numbered articles. */
function SideArticle({ article, number, accent }: SideArticleProps) {
  return (
    <article className="relative border-b border-line pb-[27px] pt-[26px]">
      {SHOW_NUMBERS && (
        <span
          className="absolute right-0 top-[26px] font-serif text-xs font-medium text-subtle"
          aria-hidden
        >
          {number}
        </span>
      )}
      <p
        className={`h-6 pt-[6.5px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.5px] ${ACCENT_TEXT[accent]}`}
      >
        {article.category}
      </p>
      <h4 className="max-w-[297px] pt-[9px] font-serif text-[26px] font-medium leading-[28.08px] text-ink">
        <Link href={article.href} className="hover:underline">
          {article.title}
        </Link>
      </h4>
      <div className="flex gap-[17px] pt-6 text-[10px] leading-[15px] text-subtle">
        <span>{article.readTime}</span>
        {article.updated && <span>{article.updated}</span>}
      </div>
    </article>
  );
}

export default function MagazineSection({
  section,
}: {
  section: MagazineSectionData;
}) {
  const { lead, items, quote, accent, mirrored, bordered } = section;

  return (
    <section className={bordered ? "border-t border-line" : undefined}>
      <div className="mx-auto max-w-[1099px] px-3.5 py-16 lg:px-5 lg:py-[105px]">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          index={section.index}
          href={section.href}
          accent={accent}
        />

        {/* Mobile: big article first, then the small ones.
            Desktop: two columns. `mirrored` swaps which side is big. */}
        <div
          className={`grid gap-10 pt-[35px] lg:gap-[54px] ${
            mirrored ? "lg:grid-cols-[327fr_678fr]" : "lg:grid-cols-[678fr_327fr]"
          }`}
        >
          {/* Big article */}
          <article className={mirrored ? "lg:order-2" : undefined}>
            <div className="relative h-[260px] overflow-hidden bg-panel lg:h-[410px]">
              {lead.image && (
                <Image
                  src={lead.image}
                  alt={lead.imageAlt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 678px, 100vw"
                  className="object-cover"
                />
              )}
              {lead.badge && (
                <span className="absolute bottom-0 left-0 bg-ink px-[13px] py-[9px] text-[9px] font-bold uppercase leading-[13.5px] tracking-[1.08px] text-white">
                  {lead.badge}
                </span>
              )}
            </div>

            <div className="pt-[22px]">
              <p
                className={`h-6 pt-[6.5px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.5px] ${ACCENT_TEXT[accent]}`}
              >
                {lead.category}
              </p>
              <h3 className="max-w-[780px] pt-2 font-serif text-[28px] font-medium leading-[30px] text-ink lg:text-[34.07px] lg:leading-[34.07px]">
                <Link href={lead.href} className="hover:underline">
                  {lead.title}
                </Link>
              </h3>
              {lead.excerpt && (
                <p className="max-w-[700px] pt-3 text-base leading-[25.6px] text-subtle">
                  {lead.excerpt}
                </p>
              )}
              <div className="pt-1">
                <TextLink href={lead.href} accent={accent}>
                  {lead.ctaLabel ?? "Read more"}
                </TextLink>
              </div>
            </div>
          </article>

          {/* Small articles + quote */}
          <div className={`border-t border-ink ${mirrored ? "lg:order-1" : ""}`}>
            {items.map((article, index) => (
              <SideArticle
                key={article.href}
                article={article}
                number={String(index + 1).padStart(2, "0")}
                accent={accent}
              />
            ))}

            <figure className="mt-[30px] bg-panel p-7">
              <div className="relative h-[31px]">
                <span
                  className={`absolute -top-[13.5px] left-0 font-serif text-[50px] font-medium leading-[25px] ${ACCENT_TEXT[accent]}`}
                  aria-hidden
                >
                  “
                </span>
              </div>
              <blockquote className="max-w-[271px] pb-[13px] pt-[5px] font-serif text-[23px] font-medium leading-[26.45px] text-ink">
                {quote.text}
              </blockquote>
              <figcaption className="pt-1 text-[12.8px] leading-[19.2px] text-subtle">
                {quote.author}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}