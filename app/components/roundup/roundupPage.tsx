import Link from "next/link";
import { ArrowRight, Check, Star } from "lucide-react";
import type { RoundupPageData, RoundupPick } from "../../lib/types";
import { sponsoredLinkProps } from "../../lib/links";
import { honestReviewer } from "../../lib/reviewer";
import Avatar from "../ui/avatar";
import ArticleCalculator from "../tools/articleCalculator";

function Stars({ score }: { score: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-3 fill-rating text-rating" />
      ))}
      <span className="ml-1 font-medium text-ink">{score}</span>
      <span className="text-subtle">/ 5</span>
    </span>
  );
}

function PickCard({ pick }: { pick: RoundupPick }) {
  return (
    <article className="grid border border-line bg-surface lg:grid-cols-[auto_1fr_16rem]">
      {pick.featured ? (
        <div className="flex flex-col items-center justify-center bg-primary px-6 py-8 text-center text-cream">
          <p className="font-serif text-4xl">#{pick.rank}</p>
          <p className="mt-3 max-w-16 text-xs tracking-widest uppercase">{pick.badge}</p>
        </div>
      ) : (
        <div className="flex items-start px-6 py-8">
          <p className="font-serif text-5xl text-ink">#{pick.rank}</p>
        </div>
      )}

      <div className="border-line px-6 py-8 lg:border-r">
        <div className="flex items-start gap-4">
          <span className="grid size-14 shrink-0 place-items-center border border-ink font-serif text-2xl">
            {pick.monogram}
          </span>
          <div>
            <p className="text-[11px] tracking-widest text-subtle uppercase">{pick.eyebrow}</p>
            <h3 className="font-serif text-3xl">{pick.name}</h3>
            <Stars score={pick.score} />
          </div>
        </div>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-body">{pick.summary}</p>
        <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs text-body">
          <span>Why it stands out</span>
          {pick.reasons.map((reason) => (
            <span key={reason} className="inline-flex items-center gap-1">
              <Check className="size-3.5 text-primary" />
              {reason}
            </span>
          ))}
        </p>
      </div>

      <div className="flex flex-col px-6 py-8">
        <p className="text-[11px] tracking-widest text-subtle uppercase">Best for</p>
        <p className="mt-1 font-medium">{pick.bestFor}</p>
        <p className="mt-5 text-[11px] tracking-widest text-subtle uppercase">Price from</p>
        <p className="mt-1 font-serif text-2xl">{pick.price}</p>
        <a
          href={pick.visitHref}
          {...sponsoredLinkProps(pick.visitHref)}
          className="mt-6 inline-flex items-center justify-center gap-2 bg-ink px-4 py-3 text-xs font-semibold tracking-wide text-cream uppercase"
        >
          Check price <ArrowRight className="size-4" />
        </a>
        {pick.reviewHref && (
          <Link href={pick.reviewHref} className="mt-3 text-center text-xs text-subtle underline">
            Read full review
          </Link>
        )}
      </div>
    </article>
  );
}

export function RoundupPage({ data, calculator }: { data: RoundupPageData; calculator?: string }) {
  const reviewer = honestReviewer(data.reviewer);
  return (
    <article className="bg-paper">
      <div className="mx-auto max-w-6xl px-4 pt-8 md:px-6">
        <p className="text-[11px] tracking-widest text-subtle uppercase">
          {data.crumbs.map((crumb, i) => (
            <span key={crumb.href}>
              {i > 0 && " / "}
              <Link href={crumb.href}>{crumb.label}</Link>
            </span>
          ))}
        </p>

        <div className="mt-8 flex items-center justify-between gap-4 border-y border-ink py-3 text-[11px] tracking-widest uppercase">
          <span>Independently researched</span>
          <span className="text-subtle">{data.updated}</span>
        </div>

        <h2 className="mt-12 font-serif text-4xl md:text-5xl">{data.summaryTitle}</h2>
        <h3 className="mt-8 font-serif text-2xl">{data.summaryHeading}</h3>
        <div className="mt-4 max-w-3xl space-y-4 text-sm leading-relaxed text-body">
          {data.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <h1 className="mt-16 max-w-4xl font-serif text-5xl leading-none md:text-7xl">
          {data.title} <span className="text-primary italic">{data.titleItalic}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-body">{data.dek}</p>

        <div className="mt-8 flex flex-wrap items-center gap-6 border-y border-line py-4 text-sm">
          <div className="flex items-center gap-3">
            <Avatar className="size-10 text-xs" initials={data.author.initials} photo={data.author.photo} />
            <span>
              <span className="block text-xs text-subtle">Written by {data.author.name}</span>
              <span className="block text-xs text-subtle">{data.author.role}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Avatar variant="outline" className="size-10 text-xs" initials={reviewer.initials} photo={reviewer.photo} />
            <span>
              <span className="block text-xs">{reviewer.label}</span>
              <span className="block text-xs text-subtle">{reviewer.team}</span>
            </span>
          </div>
          <p className="inline-flex items-center gap-2 text-xs tracking-wide uppercase">
            <Check className="size-4 text-primary" />
            {data.evaluated}
          </p>
        </div>

        <div className="mt-14 flex items-end justify-between gap-4">
          <h2 className="font-serif text-4xl">Our top picks, compared</h2>
          <p className="hidden text-xs text-subtle sm:block">Swipe cards on mobile to compare.</p>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-ink text-[11px] tracking-widest text-cream uppercase">
                <th className="px-4 py-3 font-medium">Rank</th>
                <th className="px-4 py-3 font-medium">Program</th>
                <th className="px-4 py-3 font-medium">Rating</th>
                <th className="px-4 py-3 font-medium">Best for</th>
                <th className="px-4 py-3 font-medium">Price from</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {data.picks.map((pick) => (
                <tr key={pick.name} className={pick.featured ? "bg-sage" : "border-b border-line"}>
                  <td className="px-4 py-5 align-middle">
                    <span className="block font-serif text-lg">#{pick.rank}</span>
                    {pick.featured && (
                      <span className="text-[10px] tracking-widest text-primary uppercase">Top pick</span>
                    )}
                  </td>
                  <td className="px-4 py-5">
                    <span className="block font-semibold">{pick.name}</span>
                    <span className="text-xs tracking-wide text-subtle uppercase">{pick.kind}</span>
                  </td>
                  <td className="px-4 py-5">
                    <Stars score={pick.score} />
                  </td>
                  <td className="px-4 py-5">{pick.bestFor}</td>
                  <td className="px-4 py-5">{pick.price}</td>
                  <td className="px-4 py-5 text-right">
                    <a
                      href={pick.visitHref}
                      {...sponsoredLinkProps(pick.visitHref)}
                      className="inline-flex bg-ink px-4 py-3 text-[11px] font-semibold tracking-widest text-cream uppercase"
                    >
                      Visit site
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 space-y-8 pb-20">
          {data.picks.map((pick) => (
            <PickCard key={pick.name} pick={pick} />
          ))}
          <ArticleCalculator id={calculator} className="border-t border-line pt-10" />
        </div>
      </div>
    </article>
  );
}