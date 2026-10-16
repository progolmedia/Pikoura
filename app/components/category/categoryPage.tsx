import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import type { CategoryPageData } from "../../lib/category-pages";

const STEPS = [
  { n: "01", title: "Research", body: "We identify the questions, evidence and details that matter." },
  { n: "02", title: "Compare", body: "We assess the market using consistent, transparent criteria." },
  { n: "03", title: "Evaluate", body: "Editors weigh performance, experience, value and limitations." },
  { n: "04", title: "Recommend", body: "We explain who each option is—and is not—right for." },
];

const POLICIES = [
  { label: "Editorial Policy", href: "/editorial-policy" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
  { label: "Medical Review", href: "/medical-review" },
  { label: "Corrections Policy", href: "/corrections" },
];

export function CategoryTemplate({ data }: { data: CategoryPageData }) {
  return (
    <>
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-16">
          <p className="text-xs tracking-widest text-dark-body uppercase">
            Home / {data.label}
          </p>
          <div className="mt-10 grid items-end gap-10 lg:grid-cols-[1.4fr_0.8fr]">
            <div>
              <p className="text-xs font-medium tracking-widest text-mint uppercase">
                {data.label}
              </p>
              <h1 className="mt-3 max-w-xl font-serif text-5xl leading-tight md:text-6xl">
                {data.label} services &amp; products,{" "}
                <span className="text-mint italic">{data.italic}</span>
              </h1>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-dark-body">{data.lede}</p>
            </div>
            <div className="border-t border-dark-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="font-serif text-5xl text-mint">01</p>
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

          <div className="mt-14 flex items-end justify-between gap-4 border-b border-ink pb-4">
            <div>
              <p className="text-xs tracking-widest text-subtle uppercase">Find your subject</p>
              <h2 className="mt-1 font-serif text-4xl">Explore {data.label.toLowerCase()}</h2>
            </div>
            <Link href={`/${data.slug}`} className="hidden items-center gap-2 text-xs tracking-wide uppercase sm:inline-flex">
              View all <ArrowRight className="size-4" />
            </Link>
          </div>

          <ul className="mt-8 grid border border-line sm:grid-cols-2 lg:grid-cols-3">
            {data.subjects.map((subject) => (
              <li key={subject.href} className="border-b border-line sm:border-r">
                <Link href={subject.href} className="block p-6">
                  <p className="text-xs text-primary">{subject.n}</p>
                  <h3 className="mt-6 font-serif text-2xl">{subject.title}</h3>
                  <p className="mt-2 min-h-10 text-sm text-subtle">{subject.blurb}</p>
                  <ArrowRight className="mt-6 size-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sage">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
          <p className="text-xs tracking-widest text-sage-text uppercase">Current recommendations</p>
          <div className="mt-2 flex items-end justify-between gap-4 border-b border-ink pb-4">
            <h2 className="font-serif text-4xl">Top picks</h2>
            <Link href={`/${data.slug}`} className="inline-flex items-center gap-2 text-xs tracking-wide uppercase">
              View all <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <article>
              <Link href={data.feature.href}>
                <img src={data.feature.image} alt="" className="aspect-[4/3] w-full object-cover" />
                <p className="mt-5 text-xs tracking-widest text-sage-text uppercase">{data.feature.kicker}</p>
                <h3 className="mt-2 font-serif text-3xl leading-tight md:text-4xl">{data.feature.title}</h3>
              </Link>
              <p className="mt-3 max-w-md text-sm text-body">{data.feature.dek}</p>
              <p className="mt-3 flex items-center gap-1 text-sm">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-rating text-rating" />
                ))}
                <span className="ml-2 font-medium">{data.feature.score}</span>
                <span className="text-subtle">/ 5</span>
              </p>
            </article>

            <ul className="divide-y divide-sage-line border-t border-sage-line">
              {data.picks.map((pick) => (
                <li key={pick.href} className="py-5">
                  <p className="text-xs tracking-widest text-sage-text uppercase">{pick.kicker}</p>
                  <h3 className="mt-2 font-serif text-2xl">
                    <Link href={pick.href}>{pick.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm text-body">What to know, what it costs and who it may suit.</p>
                  <Link href={pick.href} className="mt-3 inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase">
                    Read article <ArrowRight className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ink text-cream">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium tracking-widest text-mint uppercase">
              The standard behind every story
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Good advice starts with <span className="text-mint italic">a better process.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-dark-body">
              Our recommendations are shaped by research, expert context, careful comparison and clear
              editorial judgment. Commercial relationships never determine our verdicts.
            </p>
            <Link href="/how-we-review" className="mt-8 inline-flex items-center gap-3 bg-cream px-4 py-3 text-xs font-semibold tracking-wide text-ink uppercase">
              How we review <ArrowRight className="size-4" />
            </Link>
          </div>
          <ol className="divide-y divide-dark-line">
            {STEPS.map((step) => (
              <li key={step.n} className="grid grid-cols-[3rem_1fr] gap-4 py-5">
                <span className="text-sm text-mint">{step.n}</span>
                <div>
                  <h3 className="font-serif text-2xl">{step.title}</h3>
                  <p className="mt-1 text-sm text-dark-body">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-auto grid max-w-6xl border-t border-dark-line sm:grid-cols-2 lg:grid-cols-4">
          {POLICIES.map((policy) => (
            <Link key={policy.href} href={policy.href} className="flex items-center justify-between border-b border-dark-line px-4 py-4 text-sm text-dark-body hover:text-cream sm:border-r lg:border-b-0">
              {policy.label}
              <ArrowRight className="size-4" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}