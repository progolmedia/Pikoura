"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, Check, Minus, Plus, Star } from "lucide-react";
import type { ReviewPageData } from "../../lib/types";
import { usePathname } from "next/navigation";
import { toggleSaved, useIsSaved } from "../../lib/saved";
import Avatar from "../ui/avatar";
import { SHOW_NUMBERS } from "../../lib/display";

function ExtraSection({ section }: { section: { id: string; label: string; html: string } }) {
  return (
    <section id={section.id} className="mt-12 scroll-mt-24 border-t border-line pt-8">
      <h2 className="font-serif text-4xl">{section.label}</h2>
      <div className="rich-text mt-4" dangerouslySetInnerHTML={{ __html: section.html }} />
    </section>
  );
}

export function ReviewPage({ data }: { data: ReviewPageData }) {
  const [open, setOpen] = useState(0);
  const pathname = usePathname();
  const slug = pathname.split("/").filter(Boolean).pop() ?? "";
  const saved = useIsSaved(slug);
  const extras = data.extraSections ?? [];
  const middle = extras.filter((s) => s.id !== "sources");
  const last = extras.filter((s) => s.id === "sources");
  const toc = [
    { id: "quick-take", label: "The quick take" },
    { id: "pros-cons", label: "Pros & cons" },
    { id: "how-it-works", label: "How it works" },
    ...middle.map(({ id, label }) => ({ id, label })),
    { id: "faq", label: "FAQ" },
    ...last.map(({ id, label }) => ({ id, label })),
  ];
  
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
          <span>Independent review</span>
          <span className="text-subtle">{data.updated}</span>
        </div>

        <h1 className="mt-8 max-w-4xl font-serif text-5xl leading-none md:text-7xl">
          {data.title}{" "}
          <span className="text-primary italic">{data.titleItalic}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-body">{data.dek}</p>

        <div className="mt-6 flex flex-wrap items-center gap-6">
          <span className="inline-flex items-center gap-1 text-sm">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-3.5 fill-rating text-rating" />
            ))}
            <span className="ml-1 font-medium">{data.score}</span>
            <span className="text-subtle">/ 5</span>
          </span>
          <span className="flex items-center gap-3 text-xs text-subtle">
            <Avatar initials={data.author.initials} photo={data.author.photo} />
            Written by {data.author.name}
            <span className="block">{data.author.role}</span>
          </span>
          <span className="flex items-center gap-3 text-xs">
            <Avatar variant="outline" initials={data.reviewer.initials} photo={data.reviewer.photo} />
            {data.reviewer.label}
            <span className="text-subtle">{data.reviewer.team}</span>
          </span>
            <button
            type="button"
            aria-pressed={saved}
            onClick={() => toggleSaved(slug)}
            className={`ml-auto inline-flex items-center gap-2 border px-3 py-2 text-[11px] tracking-widest uppercase ${
              saved ? "border-ink bg-ink text-cream" : "border-line"
            }`}
          >
            <Bookmark className={`size-3.5 ${saved ? "fill-current" : ""}`} />
            {saved ? "Saved" : "Save"}
          </button>
        </div>

        <section className="mt-8 grid bg-ink text-cream lg:grid-cols-[10rem_1fr_14rem]">
          <div className="border-b border-dark-line px-6 py-8 lg:border-r lg:border-b-0">
            <p className="text-[11px] tracking-widest text-mint uppercase">Our verdict</p>
            <p className="mt-6 font-serif text-6xl">{data.score}</p>
            <p className="mt-2 text-xs text-dark-body">out of 5</p>
          </div>
          <div className="px-6 py-8 lg:border-r lg:border-dark-line">
            <h2 className="font-serif text-3xl">{data.verdictTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-dark-body">{data.verdict}</p>
            <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-dark-body">
              {data.verdictPoints.map((point) => (
                <span key={point} className="inline-flex items-center gap-1">
                  <Check className="size-3.5 text-mint" /> {point}
                </span>
              ))}
            </p>
          </div>
          <div className="px-6 py-8">
            <p className="text-[11px] tracking-widest text-dark-body uppercase">Price from</p>
            <p className="mt-2 font-serif text-4xl">
              {data.price}
              <span className="text-base text-dark-body">{data.priceNote}</span>
            </p>
            <a
              href={data.visitHref}
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase"
            >
              Visit site <ArrowRight className="size-4" />
            </a>
            <p className="mt-3 text-[11px] text-dark-body underline">Affiliate disclosure</p>
          </div>
        </section>

        <div className="mt-12 grid gap-10 lg:grid-cols-[11rem_1fr_16rem]">
          <nav className="hidden lg:block" aria-label="In this review">
            <p className="border-b border-line pb-3 text-[11px] tracking-widest uppercase">
              In this review
            </p>
            <ol className="mt-4 space-y-3 text-sm">
              {toc.map((section, i) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-body hover:text-ink">
                    {SHOW_NUMBERS && (
                      <span className="mr-2 text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                    )}
                    {section.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0">
            <p className="border-l-2 border-primary bg-panel px-4 py-3 text-xs leading-relaxed text-body">
              {data.disclosure}
            </p>

            <section id="quick-take" className="mt-10 scroll-mt-24 border-t border-line pt-8">
              <h2 className="font-serif text-4xl">The quick take</h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-body">
                {data.quickTake.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-8 border-l-2 border-primary pl-4 font-serif text-2xl leading-snug text-primary">
                {data.bottomLine}
              </p>
            </section>

            <section id="pros-cons" className="mt-12 scroll-mt-24 border-t border-line pt-8">
              <h2 className="font-serif text-4xl">Pros &amp; cons</h2>
              <div className="mt-6 grid border border-line sm:grid-cols-2">
                <div className="bg-sage p-6">
                  <h3 className="text-sm font-semibold">What we like</h3>
                  <ul className="mt-4 space-y-2 text-sm text-sage-text">
                    {data.likes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6">
                  <h3 className="text-sm font-semibold">Keep in mind</h3>
                  <ul className="mt-4 space-y-2 text-sm text-body">
                    {data.caveats.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section id="how-it-works" className="mt-12 scroll-mt-24 border-t border-line pt-8">
              <h2 className="font-serif text-4xl">How it works</h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-body">{data.howItWorks}</p>
              {data.medicalNote && (
                <aside className="mt-6 border border-accent-blue bg-surface p-5">
                  <p className="text-[11px] tracking-widest text-accent-blue uppercase">Medical note</p>
                  <p className="mt-2 text-sm leading-relaxed text-body">{data.medicalNote}</p>
                </aside>
              )}
            </section>

            {middle.map((s) => <ExtraSection key={s.id} section={s} />)}

            <section id="faq" className="mt-12 scroll-mt-24 border-t border-line pt-8">
              <h2 className="font-serif text-4xl">Frequently asked questions</h2>
              <ul className="mt-6 divide-y divide-line border-t border-line">
                {data.faqs.map((faq, i) => {
                  const shown = open === i;
                  return (
                    <li key={faq.q}>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium"
                        aria-expanded={shown}
                        onClick={() => setOpen(shown ? -1 : i)}
                      >
                        {faq.q}
                        {shown ? <Minus className="size-4" /> : <Plus className="size-4" />}
                      </button>
                      {shown && <p className="pb-4 text-sm leading-relaxed text-body">{faq.a}</p>}
                    </li>
                  );
                })}
              </ul>
            </section>
            {last.map((s) => <ExtraSection key={s.id} section={s} />)}
            <div className="h-20" />
          </div>

          <aside className="h-fit border border-line p-5 lg:sticky lg:top-24">
            <p className="text-[11px] tracking-widest uppercase">At a glance</p>
            <dl className="mt-4 divide-y divide-line text-sm">
              {data.glance.map((row) => (
                <div key={row.label} className="flex items-start justify-between gap-4 py-3">
                  <dt className="text-[11px] tracking-widest text-subtle uppercase">{row.label}</dt>
                  <dd className="text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={data.visitHref}
              className="mt-4 block bg-ink px-4 py-3 text-center text-[11px] font-semibold tracking-widest text-cream uppercase"
            >
              {data.visitLabel}
            </a>
          </aside>
        </div>
      </div>
    </article>
  );
}