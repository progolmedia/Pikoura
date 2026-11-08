import Image from "../ui/siteImage";
import { CircleCheck } from "lucide-react";
import LinkButton from "../ui/linkButton";
import SectionHeading from "../ui/sectionHeading";
import TextLink from "../ui/textLink";
import type { Article } from "../../lib/types";
import { SHOW_NUMBERS } from "../../lib/display";

export default function HealthSection({ articles }: { articles: Article[] }) {
  const [featured, ...rest] = articles;
  if (!featured) return null;
  
  return (
    <section className="bg-sage py-24">
      <div className="mx-auto max-w-[1099px] px-3.5 lg:px-5">
        <SectionHeading
          eyebrow="Our largest focus"
          title="Health, with higher standards"
          index="02"
          href="/health"
          linkLabel="Explore health"
        />

        {/* Mobile: stacked. Desktop: big card (left) + numbered list (right). */}
        <div className="grid gap-10 pt-[38px] lg:grid-cols-[541fr_471fr] lg:gap-[46px]">
          {/* Featured article: the card overlaps the bottom of the photo */}
          <article className="relative self-start">
            {SHOW_NUMBERS && (
              <span
                className="absolute left-0 top-1 hidden font-serif text-[13px] font-medium text-ink lg:block"
                aria-hidden
              >
                01
              </span>
            )}

            <div className={`relative h-[300px] overflow-hidden bg-panel lg:h-[390px] ${SHOW_NUMBERS ? "lg:ml-12" : ""}`}>
              {featured.image && (
                <Image
                  src={featured.image}
                  alt={featured.imageAlt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 494px, 100vw"
                  className="object-cover"
                />
              )}
            </div>

            <div className={`relative -mt-16 mr-5 bg-surface px-[31px] py-[27px] lg:-mt-20 lg:mr-[30px] ${SHOW_NUMBERS ? "lg:ml-12" : ""}`}>
              <p className="h-6 pt-[6.5px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.5px] text-ink">
                {featured.category}
              </p>
              <h3 className="pt-2 font-serif text-[28px] font-medium leading-[30px] text-ink lg:text-[34px] lg:leading-[35.36px]">
                {featured.title}
              </h3>
              {featured.excerpt && (
                <p className="pt-[13px] text-base leading-[24.8px] text-subtle">
                  {featured.excerpt}
                </p>
              )}

              {featured.review && (
                <div className="flex items-center gap-2.5 pb-[22px] pt-[18px]">
                  <span className="grid size-[35px] shrink-0 place-items-center rounded-full bg-primary text-[10px] font-bold text-white">
                    {featured.review.initials}
                  </span>
                  <div>
                    <p className="text-[11px] font-bold leading-[16.5px] text-ink">
                      {featured.review.label}
                    </p>
                    <p className="pt-0.5 text-[8.8px] leading-[13.2px] text-subtle">
                      {featured.review.date}
                    </p>
                  </div>
                </div>
              )}

              <LinkButton href={featured.href} variant="solid">
                {featured.ctaLabel ?? "Read more"}
              </LinkButton>
            </div>
          </article>

          {/* Numbered list */}
          <ol className="self-start border-t border-sage-line-strong">
            {rest.map((article, index) => (
              <li
                key={article.href}
                className={`grid gap-3 border-b border-sage-line py-5 lg:gap-4 ${
                  SHOW_NUMBERS
                    ? "grid-cols-[24px_96px_1fr] lg:grid-cols-[34px_120px_1fr]"
                    : "grid-cols-[96px_1fr] lg:grid-cols-[120px_1fr]"
                }`}
              >
                {SHOW_NUMBERS && (
                  <span className="font-serif text-xs font-medium text-ink">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                )}

                <div className="relative h-[104px] overflow-hidden bg-panel lg:h-[122px]">
                  {article.image && (
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 120px, 96px"
                      className="object-cover"
                    />
                  )}
                </div>

                <div className="min-w-0">
                  <p className="h-6 pt-[6.5px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.5px] text-ink">
                    {article.category}
                  </p>
                  <h4 className="pt-[5px] font-serif text-xl font-medium leading-[22px] text-ink lg:text-2xl lg:leading-[25.2px]">
                    {article.title}
                  </h4>
                  {article.excerpt && (
                    <p className="pb-2.5 pt-[5px] text-xs leading-[17.4px] text-subtle">
                      {article.excerpt}
                    </p>
                  )}
                  <div className="pt-1">
                    <TextLink href={article.href}>Read article</TextLink>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Medical notice */}
        <div className="mt-[42px] flex flex-col gap-4 border border-sage-outline px-[22px] py-[19px] sm:flex-row sm:items-center sm:gap-[15px]">
          <CircleCheck
            className="size-6 shrink-0 text-primary"
            strokeWidth={1.25}
            aria-hidden
          />
          <p className="flex-1 text-xs leading-[18px] text-sage-text">
            <strong className="font-bold">Responsible health content.</strong>{" "}
            Our health articles are evidence-led, reviewed for accuracy and
            clearly distinguish information from medical advice.
          </p>
          <LinkButton href="/medical-review" className="shrink-0 self-start sm:self-auto">
            Our medical standards
          </LinkButton>
        </div>
      </div>
    </section>
  );
}