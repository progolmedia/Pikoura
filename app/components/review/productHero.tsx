"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Bookmark, Check, Search, Star, X } from "lucide-react";
import type { ReviewPageData } from "../../lib/types";
import { unwrapNextImageUrl } from "../../lib/imageUrl";
import Avatar from "../ui/avatar";
import { sponsoredLinkProps } from "../../lib/links";
import { honestReviewer } from "../../lib/reviewer";

export interface ProductPhoto {
  src: string;
  alt: string;
}

const MAX_PHOTOS = 6;

/** Every picture inside some HTML, in order, with its alt text. */
function photosInHtml(html: string): ProductPhoto[] {
  const tags = html.match(/<img\b[^>]*>/gi) ?? [];
  return tags
    .map((tag) => ({
      src: tag.match(/\bsrc="([^"]+)"/i)?.[1] ?? "",
      alt: tag.match(/\balt="([^"]*)"/i)?.[1] ?? "",
    }))
    .filter((p) => p.src && !p.src.startsWith("data:"));
}

/**
 * The pictures for the gallery: the product photos chosen in the admin,
 * otherwise the pictures already in the review, otherwise the article's card image.
 */
export function productPhotos(data: ReviewPageData, cardImage?: string, cardAlt?: string): ProductPhoto[] {
  const name = `${data.title} ${data.titleItalic}`.trim();
  const chosen = (data.productImages ?? []).filter(Boolean).map((src) => ({ src, alt: name }));
  const fromReview = (data.extraSections ?? []).flatMap((s) => photosInHtml(s.html));
  const card = cardImage ? [{ src: unwrapNextImageUrl(cardImage), alt: cardAlt || name }] : [];

  const list = chosen.length > 0 ? chosen : fromReview.length > 0 ? fromReview : card;
  const seen = new Set<string>();
  return list
    .filter((p) => (seen.has(p.src) ? false : (seen.add(p.src), true)))
    .slice(0, MAX_PHOTOS)
    .map((p) => ({ ...p, alt: p.alt || name }));
}

interface Props {
  data: ReviewPageData;
  photos: ProductPhoto[];
  /** The category's name, from the breadcrumbs, e.g. "Beauty". */
  category?: string;
  saved: boolean;
  onSave: () => void;
}

export function ProductHero({ data, photos, category, saved, onSave }: Props) {
  const [current, setCurrent] = useState(0);
  const reviewer = honestReviewer(data.reviewer);
  const [zoomed, setZoomed] = useState(false);
  const photo = photos[current];
  const highlights = (data.highlights?.length ? data.highlights : data.verdictPoints).filter(Boolean);
  const name = `${data.title} ${data.titleItalic}`.trim();

  useEffect(() => {
    if (!zoomed) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setZoomed(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [zoomed]);

  return (
    <section className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
      {/* the pictures: on desktop they stay in view while the details beside them scroll past */}
      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        {photo ? (
          <div className="relative aspect-square overflow-hidden border border-line bg-panel">
            {/* eslint-disable-next-line @next/next/no-img-element -- pictures can come from any host */}
            <img src={photo.src} alt={photo.alt} className="size-full object-contain p-6 md:p-10" />
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label="Enlarge picture"
              className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-paper shadow-sm transition-transform duration-150 hover:scale-105 active:scale-95"
            >
              <Search className="size-4" />
            </button>
          </div>
        ) : (
          <div className="flex aspect-square flex-col justify-between bg-ink p-8 text-cream md:p-10">
            <p className="text-[11px] tracking-widest text-mint uppercase">{category ?? "Independent review"}</p>
            <p className="font-serif text-5xl leading-none md:text-6xl">{data.title}</p>
            <p className="flex items-center gap-2 text-sm text-dark-body">
              <Star className="size-4 fill-rating text-rating" />
              <span className="text-cream">{data.score}</span> / 5 · Pikoura verdict
            </p>
          </div>
        )}

        {photos.length > 1 && (
          <div className="mt-3 grid grid-cols-6 gap-2">
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Show picture ${i + 1}`}
                aria-pressed={i === current}
                className={`aspect-square overflow-hidden border bg-panel ${
                  i === current ? "border-ink" : "border-line opacity-70 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- pictures can come from any host */}
                <img src={p.src} alt="" className="size-full object-contain p-1" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* the product details */}
      <div className="min-w-0">
        <h1 className="font-serif text-4xl leading-tight md:text-6xl md:leading-none">
          {data.title} <span className="text-primary italic">{data.titleItalic}</span>
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-3.5 fill-rating text-rating" />
            ))}
            <span className="ml-1 font-medium">{data.score}</span>
            <span className="text-subtle">/ 5 Pikoura rating</span>
          </span>
        </div>

        {data.price && (
          <div className="mt-5">
            <p className="text-[11px] tracking-widest text-subtle uppercase">Price from</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
              {data.originalPrice && (
                <s className="text-xl text-subtle">
                  <span className="sr-only">Usually </span>
                  {data.originalPrice}
                </s>
              )}
              <span className="font-serif text-4xl md:text-5xl">{data.price}</span>
              {data.priceNote && <span className="text-sm text-subtle">{data.priceNote}</span>}
            </p>
          </div>
        )}

        {data.dek && <p className="mt-4 text-base leading-relaxed text-body">{data.dek}</p>}

        {highlights.length > 0 && (
          <div className="mt-5 border border-line bg-panel px-5 py-4">
            <h2 className="font-serif text-2xl">Quick highlights</h2>
            <ul className="mt-3 space-y-2 text-sm text-body">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-sage">
                    <Check className="size-3 text-primary" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.visitHref && (
          <div className="mt-5">
            <a
              href={data.visitHref}
              {...sponsoredLinkProps(data.visitHref)}
              className="inline-flex w-full items-center justify-center gap-2 bg-ink px-6 py-4 text-xs font-semibold tracking-widest text-cream uppercase transition-transform duration-150 active:scale-[0.98] sm:w-auto"
            >
              {data.visitLabel || (data.price ? "Check price" : `Visit ${data.title}`)}
              <ArrowRight className="size-4" />
            </a>
            <p className="mt-2 text-[11px] text-subtle">
              We may earn a commission if you buy through this link. It never changes our verdict.
            </p>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-4">
          <span className="flex items-center gap-3 text-xs text-subtle">
            <Avatar initials={data.author.initials} photo={data.author.photo} />
            Written by {data.author.name}
            <span className="block">{data.author.role}</span>
          </span>
          <span className="flex items-center gap-3 text-xs">
            <Avatar variant="outline" initials={reviewer.initials} photo={reviewer.photo} />
            {reviewer.label}
            <span className="text-subtle">{reviewer.team}</span>
          </span>
          <button
            type="button"
            aria-pressed={saved}
            onClick={onSave}
            className={`ml-auto inline-flex items-center gap-2 border px-3 py-2 text-[11px] tracking-widest uppercase ${
              saved ? "border-ink bg-ink text-cream" : "border-line"
            }`}
          >
            <Bookmark className={`size-3.5 ${saved ? "fill-current" : ""}`} />
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      {zoomed && photo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={name}
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-50 grid place-items-center bg-ink/90 p-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- pictures can come from any host */}
          <img src={photo.src} alt={photo.alt} className="max-h-full max-w-full bg-paper object-contain p-4" />
          <button
            type="button"
            aria-label="Close"
            onClick={() => setZoomed(false)}
            className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-paper"
          >
            <X className="size-5" />
          </button>
        </div>
      )}
    </section>
  );
}
