"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import Logo from "../ui/logo";
import { EXPLORE_LINKS } from "../../lib/navigation";

type Kind = "review" | "comparison" | "best-of";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "review", label: "Reviews" },
  { id: "comparison", label: "Comparisons" },
  { id: "best-of", label: "Best-of lists" },
  { id: "category", label: "Categories" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

const POPULAR: { kind: Kind; label: string; title: string; href: string }[] = [
  { kind: "best-of", label: "Best of", title: "Best Online Weight Loss Programs", href: "/health/weight-loss/best-of" },
  { kind: "review", label: "Review", title: "Modern Health Review: Our Expert Verdict", href: "/health/modern-health" },
  { kind: "comparison", label: "Comparison", title: "Modern Health vs WellPath", href: "/health/modern-health-vs-wellpath" },
  { kind: "review", label: "Review", title: "Best Air Purifiers for Cleaner Indoor Air", href: "/home-kitchen/air-purifiers" },
];

const MOBILE_LINKS = [
  { label: "Comparisons", href: "/comparisons" },
  { label: "How We Review", href: "/how-we-review" },
];

export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterId>("all");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  const q = query.trim().toLowerCase();

  const categories = useMemo(
    () => EXPLORE_LINKS.filter((item) => item.label.toLowerCase().includes(q)),
    [q],
  );

  const popular = useMemo(
    () =>
      POPULAR.filter((item) => {
        const matchesFilter = filter === "all" || filter === item.kind;
        return matchesFilter && item.title.toLowerCase().includes(q);
      }),
    [filter, q],
  );

  const showCategories = filter === "all" || filter === "category";

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[80] overflow-y-auto bg-paper"
      style={{ position: "fixed", inset: 0, height: "100dvh", width: "100vw" }}
    >
      <div className="mx-auto flex h-[62px] max-w-[1440px] items-center justify-between border-b border-line px-3.5 lg:px-7">
        <Logo />
        <button
          type="button"
          aria-label="Close search"
          onClick={onClose}
          className="grid size-10 place-items-center rounded-full hover:bg-ink/5"
        >
          <X className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Phone: coverage list */}
      <div className="mx-auto max-w-3xl px-6 py-10 lg:hidden">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-subtle uppercase">
          Explore our coverage
        </p>
        <ul className="mt-4 border-t border-line">
          {EXPLORE_LINKS.map((item, index) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className="flex items-baseline justify-between border-b border-line py-4"
              >
                <span className="font-serif text-3xl">{item.label}</span>
                <span className="text-xs text-subtle">0{index + 1}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex gap-6 text-sm underline">
          {MOBILE_LINKS.map((item) => (
            <Link key={item.href} href={item.href} onClick={onClose}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Desktop: search */}
      <div className="mx-auto hidden max-w-3xl px-4 py-16 lg:block">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-ink uppercase">
          Search the brief
        </p>

        <label className="mt-4 flex items-center gap-3 border-b-2 border-ink pb-3">
          <Search className="size-6 shrink-0 text-subtle" strokeWidth={1.5} />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search brands, products, reviews..."
            className="w-full bg-transparent font-serif text-5xl text-ink outline-none placeholder:text-subtle"
          />
        </label>

        <div className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold ${
                  active ? "bg-ink text-paper" : "border border-line text-ink hover:bg-ink/5"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {showCategories && (
          <ul className="mt-10 border-t border-line">
            {categories.map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex items-baseline justify-between border-b border-line py-5"
                >
                  <span className="font-serif text-3xl">{item.label}</span>
                  <span className="text-xs text-subtle">0{index + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {filter !== "category" && (
          <section className={showCategories ? "mt-8" : "mt-10"}>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-ink uppercase">
              Popular right now
            </p>
            <ul className="mt-4 border-t border-line">
              {popular.length === 0 && (
                <li className="border-b border-line py-5 text-sm text-subtle">No matches.</li>
              )}
              {popular.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="grid grid-cols-[7rem_1fr_auto] items-center gap-4 border-b border-line py-4"
                  >
                    <span className="text-[11px] font-semibold tracking-[0.14em] text-primary uppercase">
                      {item.label}
                    </span>
                    <span className="font-serif text-lg">{item.title}</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>,
    document.body,
  );
}