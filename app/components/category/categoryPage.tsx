import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import type { Article, CategoryPageData } from "../../lib/types";
import HowWeReview from "../sections/howWeReview";
import ArticleTile from "../ui/articleTile";
import SiteImage from "../ui/siteImage";
import { SHOW_NUMBERS } from "../../lib/display";

const slugOf = (href: string) => href.split("/").filter(Boolean).pop() ?? "";

interface Props {
  data: CategoryPageData;
  /** Newest published articles in this category. */
  latest?: Article[];
  /** Published articles per subject, keyed by subject address. */
  counts?: Record<string, number>;
}

export function CategoryPage({ data, latest = [], counts = {} }: Props) {
  const hasSubjects = data.subjects.length > 0;
  const hasFeature = data.feature.title.trim().length > 0;
  const viewAll = `/${data.slug}/all`;

  return (
    <>
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-16">
          <p className="text-xs tracking-widest text-dark-body uppercase">Home / {data.label}</p>
          <div className="mt-10 grid items-end gap-10 lg:grid-cols-[1.4fr_0.8fr]">
            <div>
              <p className="text-xs font-medium tracking-widest text-mint uppercase">{data.label}</p>
              <h1 className="mt-3 max-w-xl font-serif text-5xl leading-tight md:text-6xl">
                {data.label} services &amp; products,{" "}
                <span className="text-mint italic">{data.italic}</span>
              </h1>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-dark-body">{data.lede}</p>
            </div>
            <div className="border-t border-dark-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              {SHOW_NUMBERS && <p className="font-serif text-5xl text-mint">01</p>}
              <ul className="mt-6 space-y-3 text-sm text-dark-body">
                <li>Evidence-led guidance</li>
                <li>Expert review where appropriate</li>
                <li>Transparent methodology</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
          <h2 className="font-serif text-4xl">{data.label} Category Summary</h2>
          <h3 className="mt-8 font-serif text-2xl">{data.label}</h3>
          <div className="mt-4 max-w-3xl space-y-4 text-sm leading-relaxed text-body">
            {data.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {hasSubjects && (
            <>
              <div className="mt-14 flex items-end justify-between gap-4 border-b border-ink pb-4">
                <div>
                  <p className="text-xs tracking-widest text-subtle uppercase">Find your subject</p>
                  <h2 className="mt-1 font-serif text-4xl">Explore {data.label.toLowerCase()}</h2>
                </div>
                <Link
                  href={viewAll}
                  className="hidden items-center gap-2 text-xs tracking-wide uppercase sm:inline-flex"
                >
                  View all <ArrowRight className="size-4" />
                </Link>
              </div>

              <ul className="mt-8 grid border border-line sm:grid-cols-3 lg:grid-cols-4">
                {data.subjects.map((subject) => {
                  const n = counts[slugOf(subject.href)] ?? 0;
                  return (
                    <li key={subject.href} className="border-b border-line sm:border-r">
                      <Link href={subject.href} className="block p-6">
                        {SHOW_NUMBERS && <p className="text-xs text-primary">{subject.n}</p>}
                        <h3 className="mt-0 font-serif text-2xl">{subject.title}</h3>
                        <p className="mt-2 min-h-10 text-sm text-subtle">{subject.blurb}</p>
                        {n > 0 && (
                          <p className="mt-2 text-xs text-primary">
                            {n} {n === 1 ? "article" : "articles"}
                          </p>
                        )}
                        <ArrowRight className="mt-6 size-4" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </section>

      {hasFeature && (
        <section className="bg-sage">
          <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
            <p className="text-xs tracking-widest text-sage-text uppercase">Current recommendations</p>
            <div className="mt-2 flex items-end justify-between gap-4 border-b border-ink pb-4">
              <h2 className="font-serif text-4xl">Top picks</h2>
              <Link href={viewAll} className="inline-flex items-center gap-2 text-xs tracking-wide uppercase">
                View all <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <article>
                <Link href={data.feature.href}>
                  {data.feature.image && (
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-panel">
                      <SiteImage
                        src={data.feature.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 560px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <p className="mt-5 text-xs tracking-widest text-sage-text uppercase">
                    {data.feature.kicker}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl leading-tight md:text-4xl">
                    {data.feature.title}
                  </h3>
                </Link>
                <p className="mt-3 max-w-md text-sm text-body">{data.feature.dek}</p>
                {data.feature.score && (
                  <p className="mt-3 flex items-center gap-1 text-sm">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-rating text-rating" />
                    ))}
                    <span className="ml-2 font-medium">{data.feature.score}</span>
                    <span className="text-subtle">/ 5</span>
                  </p>
                )}
              </article>

              <ul className="divide-y divide-sage-line border-t border-sage-line">
                {data.picks.map((pick) => (
                  <li key={pick.href} className="py-5">
                    <p className="text-xs tracking-widest text-sage-text uppercase">{pick.kicker}</p>
                    <h3 className="mt-2 font-serif text-2xl">
                      <Link href={pick.href}>{pick.title}</Link>
                    </h3>
                    <p className="mt-2 text-sm text-body">
                      What to know, what it costs and who it may suit.
                    </p>
                    <Link
                      href={pick.href}
                      className="mt-3 inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase"
                    >
                      Read article <ArrowRight className="size-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {latest.length > 0 && (
        <section className="bg-paper">
          <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
            <div className="flex items-end justify-between gap-4 border-b border-ink pb-4">
              <h2 className="font-serif text-4xl">Latest in {data.label}</h2>
              <Link href={viewAll} className="inline-flex items-center gap-2 text-xs tracking-wide uppercase">
                View all <ArrowRight className="size-4" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {latest.map((a) => (
                <li key={a.href}>
                  <ArticleTile article={a} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <HowWeReview />
    </>
  );
}