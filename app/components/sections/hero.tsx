"use client";

import { useEffect, useState } from "react";
import Image from "../ui/siteImage";
import { Check, Search } from "lucide-react";
import LinkButton from "../ui/linkButton";
import { DEFAULT_HERO } from "../../lib/homepageDefaults";
import type { HeroConfig } from "../../lib/types";

export default function Hero({ config = DEFAULT_HERO }: { config?: HeroConfig }) {
  const [index, setIndex] = useState(0);
  const images = config.slides.length > 0 ? config.slides : DEFAULT_HERO.slides;
  const current = index % images.length;

  useEffect(() => {
    if (images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setIndex((c) => (c + 1) % images.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <section className="grid border-b border-line lg:min-h-[689px] lg:grid-cols-[52fr_48fr]">
      <div className="flex flex-col justify-center px-3.5 pt-16 pb-14 lg:pt-[108px] lg:pr-10 lg:pb-[70px] lg:pl-7">
        <div className="w-full max-w-[504px]">
          <div className="flex items-center gap-[18px] pb-8">
            <p className="text-[10px] leading-[15px] font-bold tracking-[1.5px] text-primary uppercase">
              {config.eyebrow}
            </p>
            <span className="h-px w-[58px] bg-primary" aria-hidden />
          </div>

          <h1 className="pb-7 font-serif text-[44px] leading-[44px] font-medium tracking-[-0.055em] text-ink lg:text-[65.94px] lg:leading-[60px]">
            <span className="block">{config.headline}</span>
            <em className="block font-normal text-primary">{config.headlineItalic}</em>
          </h1>

          <p className="pb-[34px] text-lg leading-[29.7px] text-body">{config.body}</p>

          <button
            type="button"
            aria-label="Search products, brands or categories"
            className="flex h-16 w-full max-w-[560px] items-center gap-3.5 border border-ink bg-surface px-[18px] text-left"
          >
            <Search className="size-5 shrink-0" strokeWidth={1.5} aria-hidden />
            <span className="min-w-0 flex-1 truncate text-base text-subtle">
              {config.searchPlaceholder}
            </span>
            <kbd className="hidden border border-line px-[7px] py-[5px] font-mono text-[11px] leading-[16.5px] text-subtle sm:block">
              ⌘ K
            </kbd>
          </button>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-7">
            {config.trustPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-[5px] text-[10px] leading-[15px] font-bold tracking-[0.4px] text-ink uppercase"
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
          if (images.length > 1) setIndex((c) => (c + 1) % images.length);
        }}
        role={images.length > 1 ? "button" : undefined}
        aria-label={images.length > 1 ? "Next image" : undefined}
      >
        {images.map((slide, i) => (
          <Image
            key={`${slide.src}-${i}`}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="(min-width: 1024px) 48vw, 100vw"
            className={`object-cover transition-opacity duration-700 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-[rgba(20,24,22,0.08)] to-transparent to-50%"
          aria-hidden
        />

        {config.imageNote && (
          <p className="pointer-events-none absolute top-[38px] right-3.5 text-[9px] leading-[13.5px] tracking-[1.17px] text-white uppercase lg:right-7">
            {config.imageNote}
          </p>
        )}

        <div
          className="absolute bottom-0 left-0 w-[327px] max-w-full bg-surface px-[30px] py-7"
          onClick={(event) => event.stopPropagation()}
        >
          <p className="h-6 pt-[6.5px] text-[10px] leading-[15px] font-bold tracking-[1.5px] text-ink uppercase">
            {config.promiseLabel}
          </p>
          <p className="pt-[9px] pb-[18px] font-serif text-[21px] leading-[25.2px] font-medium text-ink">
            {config.promiseText}
          </p>
          <LinkButton href={config.promiseCtaHref}>{config.promiseCtaLabel}</LinkButton>
        </div>
      </div>
    </section>
  );
}