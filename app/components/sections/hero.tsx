"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { Check, Search } from "lucide-react";
import LinkButton from "../ui/linkButton";
import { db } from "../../lib/firebase";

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

const FALLBACK: HeroSlide[] = [
  { src: "/images/hero.jpg", alt: "A woman reading in a sunlit, modern home" },
];

export default function Hero({
  slides,
  imageSrc,
  imageAlt = "A woman reading in a sunlit, modern home",
}: HeroProps) {
  const [remote, setRemote] = useState<HeroSlide[]>([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides && slides.length > 0) return;
    return onSnapshot(query(collection(db, "heroSlides"), orderBy("order")), (snap) => {
      setRemote(snap.docs.map((doc) => doc.data() as HeroSlide));
    });
  }, [slides]);

  const images: HeroSlide[] =
    slides && slides.length > 0
      ? slides
      : remote.length > 0
        ? remote
        : imageSrc
          ? [{ src: imageSrc, alt: imageAlt }]
          : FALLBACK;

  useEffect(() => {
    if (images.length < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % images.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [images.length]);

  useEffect(() => {
    if (index >= images.length) setIndex(0);
  }, [images.length, index]);

  return (
    <section className="grid border-b border-line lg:min-h-[689px] lg:grid-cols-[52fr_48fr]">
      <div className="flex flex-col justify-center px-3.5 pt-16 pb-14 lg:pt-[108px] lg:pr-10 lg:pb-[70px] lg:pl-7">
        <div className="w-full max-w-[504px]">
          <div className="flex items-center gap-[18px] pb-8">
            <p className="text-[10px] leading-[15px] font-bold tracking-[1.5px] text-primary uppercase">
              Independent consumer research
            </p>
            <span className="h-px w-[58px] bg-primary" aria-hidden />
          </div>

          <h1 className="pb-7 font-serif text-[44px] leading-[44px] font-medium tracking-[-0.055em] text-ink lg:text-[65.94px] lg:leading-[60px]">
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

        <p className="pointer-events-none absolute top-[38px] right-3.5 text-[9px] leading-[13.5px] tracking-[1.17px] text-white uppercase lg:right-7">
          Evidence-led. Reader-first. Since 2026.
        </p>

        <div
          className="absolute bottom-0 left-0 w-[327px] max-w-full bg-surface px-[30px] py-7"
          onClick={(event) => event.stopPropagation()}
        >
          <p className="h-6 pt-[6.5px] text-[10px] leading-[15px] font-bold tracking-[1.5px] text-ink uppercase">
            Our promise
          </p>
          <p className="pt-[9px] pb-[18px] font-serif text-[21px] leading-[25.2px] font-medium text-ink">
            Clear recommendations, rigorous standards, no hidden agenda.
          </p>
          <LinkButton href="/how-we-review">How we review</LinkButton>
        </div>
      </div>
    </section>
  );
}