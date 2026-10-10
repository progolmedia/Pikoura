import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "../../lib/categories";

export default function CategoryRail() {
  return (
    <section className="mx-auto max-w-[1099px] px-3.5 pb-20 pt-[60px] lg:px-5">
      {/* Top row */}
      <div className="flex items-start justify-between border-b border-ink pb-[15px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.4px] text-ink">
        <h2>Explore by category</h2>
        <span>01 — 06</span>
      </div>

      {/* Mobile: 2 columns. Tablet: 3. Desktop: 6 in one row. */}
      <div className="grid grid-cols-2 border-l border-line sm:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((category, index) => (
          <Link
            key={category.href}
            href={category.href}
            className="group relative flex min-h-[284px] flex-col border-b border-r border-line px-4 pb-5 pt-6 transition-colors hover:bg-surface lg:border-b-0"
          >
            <span className="h-6 pt-2 font-serif text-[11px] font-medium text-subtle">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="relative mt-7 h-[110px] overflow-hidden bg-panel">
              {category.image && (
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 160px, 50vw"
                  className="object-cover"
                />
              )}
            </div>

            <div className="pt-5">
              <h3 className="font-serif text-xl font-medium leading-[21px] text-ink">
                {category.title}
              </h3>
              <p className="pt-1.5 text-[10px] leading-[14.5px] text-subtle">
                {category.description}
              </p>
            </div>

            <ArrowRight
              className="absolute bottom-[18px] right-4 size-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden
            />
          </Link>
        ))}
      </div>
    </section>
  );
}