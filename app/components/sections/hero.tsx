"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Search } from "lucide-react";
import LinkButton from "../ui/linkButton";

const TRUST_POINTS: string[] = [
  "Independently researched",
  "Expert reviewed",
  "Always transparent",
];

export interface HeroSlide {
  src: string;
  alt: string;
}

interface HeroProps {
  slides?: HeroSlide[];
  imageSrc?: string;
  imageAlt?: string;
}

const FALLBACK: HeroSlide[] = [];

export default function Hero({
  slides,
  imageSrc,
  imageAlt = "A woman reading in a sunlit, modern home",
}: HeroProps) {
  const images: HeroSlide[] =
    slides && slides.length > 0
      ? slides
      : imageSrc
        ? [{ src: imageSrc, alt: imageAlt }]
        : FALLBACK;

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % images.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <section className="grid border-b border-line lg:min-h-[689px] lg:grid-cols-[52fr_48fr]">
      <div className="flex flex-col justify-center px-3.5 pb-14 pt-16 lg:pb-[70px] lg:pl-7 lg:pr-10 lg:pt-[108px]">
        <div className="w-full max-w-[504px]">
          <div className="flex items-center gap-[18px] pb-8">
            <p className="text-[10px] font-bold uppercase leading-[15px] tracking-[1.5px] text-primary">
              Independent consumer research
            </p>
            <span className="h-px w-[58px] bg-primary" aria-hidden />
          </div>

          <h1 className="pb-7 font-serif text-[44px] font-medium leading-[44px] tracking-[-0.055em] text-ink lg:text-[65.94px] lg:leading-[60px]">
            <span className="block">Smarter choices.</span>
            <em className="block font-normal text-primary">Better decisions.</em>
          </h1>

          <p className="pb-[34px] text-lg leading-[29.7px] text-body">
            Independent reviews, comparisons and research to help you choose the
            products and services worth your time and money.
          </p>

          <button
            type="button"
            aria-label="Search products, brands or categories"
            className="flex h-16 w-full max-w-[560px] items-center gap-3.5 border border-ink bg-surface px-[18px] text-left"
          >
            <Search className="size-5 shrink-0" strokeWidth={1.5} aria-hidden />
            <span className="min-w-0 flex-1 truncate text-base text-subtle">
              Search products, brands or categories...
            </span>
            <kbd className="hidden border border-line px-[7px] py-[5px] font-mono text-[11px] leading-[16.5px] text-subtle sm:block">
              ⌘ K
            </kbd>
          </button>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-7">
            {TRUST_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-center gap-[5px] text-[10px] font-bold uppercase leading-[15px] tracking-[0.4px] text-ink"
              >
                <Check className="size-3.5 shrink-0" strokeWidth={1.5} aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className="relative min-h-[460px] cursor-pointer overflow-hidden bg-panel lg:min-h-[590px]"
        onClick={() => {
          if (images.length < 2) return;
          setIndex((current) => (current + 1) % images.length);
        }}
        role={images.length > 1 ? "button" : undefined}
        aria-label={images.length > 1 ? "Next image" : undefined}
      >
        {images.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="(min-width: 1024px) 48vw, 100vw"
            className={`object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-[rgba(20,24,22,0.08)] to-transparent to-50%"
          aria-hidden
        />

        <p className="pointer-events-none absolute right-3.5 top-[38px] text-[9px] uppercase leading-[13.5px] tracking-[1.17px] text-white lg:right-7">
          Evidence-led. Reader-first. Since 2026.
        </p>

        <div
          className="absolute bottom-0 left-0 w-[327px] max-w-full bg-surface px-[30px] py-7"
          onClick={(event) => event.stopPropagation()}
        >
          <p className="h-6 pt-[6.5px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.5px] text-ink">
            Our promise
          </p>
          <p className="pb-[18px] pt-[9px] font-serif text-[21px] font-medium leading-[25.2px] text-ink">
            Clear recommendations, rigorous standards, no hidden agenda.
          </p>
          <LinkButton href="/how-we-review">How we review</LinkButton>
        </div>
      </div>
    </section>
  );
}