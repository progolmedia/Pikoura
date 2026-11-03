import Link from "next/link";
import { TrendingUp } from "lucide-react";
import type { TrendingItem } from "../../lib/types";

export default function TrendingBar({ items }: { items: TrendingItem[] }) {
  if (items.length === 0) return null;

  const shouldLoop = items.length >= 3;
  const displayItems = shouldLoop ? [...items, ...items] : items;

  return (
    <div className="flex items-center gap-[11px] overflow-hidden py-4 pl-3.5 lg:py-[25px] lg:pl-[34px]">
      <div className="flex shrink-0 items-center gap-[9px] bg-paper pr-1 text-primary">
        <TrendingUp className="size-6" strokeWidth={1.5} aria-hidden />
        <span className="text-[15px] font-semibold">Trending</span>
      </div>

      <div className="group min-w-0 flex-1 overflow-hidden">
        <ul
          className={`flex w-max ${
            shouldLoop
              ? "animate-marquee group-hover:[animation-play-state:paused]"
              : ""
          } motion-reduce:animate-none`}
        >
          {displayItems.map((item, index) => (
            <li key={`${item.href}-${index}`} className="flex">
              <Link
                href={item.href}
                className="pr-2 text-[15px] leading-[30px] whitespace-nowrap text-body hover:text-ink hover:underline"
              >
                {item.text}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}