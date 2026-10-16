import Link from "next/link";
import { TrendingUp } from "lucide-react";
import { TRENDING } from "../../lib/trending";

export default function TrendingBar() {
  return (
    <div className="flex items-center gap-[11px] overflow-hidden py-4 pl-3.5 lg:py-[25px] lg:pl-[34px]">
      {/* Fixed label: stays put while the headlines scroll */}
      <div className="flex shrink-0 items-center gap-[9px] bg-paper pr-1 text-primary">
        <TrendingUp className="size-6" strokeWidth={1.5} aria-hidden />
        <span className="text-[15px] font-semibold">Trending</span>
      </div>

      {/* Scrolling headlines. The list is rendered twice so the loop has no gap;
          the second copy is hidden from screen readers. */}
      <div className="group min-w-0 flex-1 overflow-hidden">
        <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <li key={copy} className="flex" aria-hidden={copy === 1}>
              {TRENDING.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="whitespace-nowrap pr-12 text-[15px] leading-[30px] text-body hover:text-ink hover:underline"
                >
                  {item.text}
                </Link>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}