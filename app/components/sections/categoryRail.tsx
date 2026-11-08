"use client";

import { useRef, useState } from "react";
import Image from "../ui/siteImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "../../lib/types";
import { SHOW_NUMBERS } from "../../lib/display";

export default function CategoryRail({ categories }: { categories: Category[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function scrollToIndex(index: number) {
    const root = scroller.current;
    const card = root?.children[index] as HTMLElement | undefined;
    if (!root || !card) return;
    root.scrollTo({ left: card.offsetLeft - root.offsetLeft, behavior: "smooth" });
    setActive(index);
  }

  function onScroll() {
    const root = scroller.current;
    if (!root) return;
    const cards = Array.from(root.children) as HTMLElement[];
    const left = root.scrollLeft;
    let nearest = 0;
    let distance = Infinity;
    cards.forEach((card, index) => {
      const delta = Math.abs(card.offsetLeft - root.offsetLeft - left);
      if (delta < distance) {
        distance = delta;
        nearest = index;
      }
    });
    setActive(nearest);
  }

  return (
    <section className="mx-auto max-w-[1099px] px-3.5 pt-10 pb-16 lg:px-5 lg:pt-[60px] lg:pb-20">
      <div className="flex items-start justify-between border-b border-ink pb-[15px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.4px] text-ink">
        <h2>Explore by category</h2>
        {SHOW_NUMBERS && <span>01 — {String(categories.length).padStart(2, "0")}</span>}
      </div>

      <div
        ref={scroller}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory gap-0 overflow-x-auto border-l border-line [scrollbar-width:none] lg:grid lg:grid-cols-6 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((category, index) => (
          <Link
            key={category.href}
            href={category.href}
            className="group relative flex w-[78vw] shrink-0 snap-start flex-col border-r border-b border-line px-4 pt-6 pb-12 lg:w-auto lg:min-h-[284px] lg:border-b-0 lg:pb-5"
          >
            {SHOW_NUMBERS && (
              <span className="font-serif text-[11px] font-medium text-subtle">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}

            <div className="relative mt-4 h-[150px] overflow-hidden bg-panel lg:mt-7 lg:h-[110px]">
              {category.image && (
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 160px, 78vw"
                  className="object-cover"
                />
              )}
            </div>

            <div className="pt-4 lg:pt-5">
              <h3 className="font-serif text-xl leading-[21px] font-medium text-ink">
                {category.title}
              </h3>
              <p className="pt-1.5 text-[10px] leading-[14.5px] text-subtle">
                {category.description}
              </p>
            </div>

            <ArrowRight
              className="absolute right-4 bottom-4 size-4 lg:bottom-[18px]"
              strokeWidth={1.5}
              aria-hidden
            />
          </Link>
        ))}
      </div>

      <div className="flex justify-center gap-2 pt-5 lg:hidden">
        {categories.map((category, index) => (
          <button
            key={category.href}
            type="button"
            aria-label={`Show ${category.title}`}
            onClick={() => scrollToIndex(index)}
            className={`h-1.5 rounded-full transition-all ${
              active === index ? "w-6 bg-ink" : "w-1.5 bg-line"
            }`}
          />
        ))}
      </div>
    </section>
  );
}