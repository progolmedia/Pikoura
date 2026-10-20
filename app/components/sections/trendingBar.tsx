"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { TrendingUp } from "lucide-react";
import { db } from "../../lib/firebase";
import { TRENDING, type TrendingItem } from "../../lib/trending";

export default function TrendingBar() {
  const [items, setItems] = useState<TrendingItem[]>(TRENDING);

  useEffect(() => {
    const unsub = onSnapshot(query(collection(db, "trending"), orderBy("order")), (snap) => {
      if (snap.empty) {
        setItems(TRENDING);
        return;
      }
      setItems(snap.docs.map((doc) => doc.data() as TrendingItem));
    });
    return unsub;
  }, []);

  return (
    <div className="flex items-center gap-[11px] overflow-hidden py-4 pl-3.5 lg:py-[25px] lg:pl-[34px]">
      <div className="flex shrink-0 items-center gap-[9px] bg-paper pr-1 text-primary">
        <TrendingUp className="size-6" strokeWidth={1.5} aria-hidden />
        <span className="text-[15px] font-semibold">Trending</span>
      </div>

      <div className="group min-w-0 flex-1 overflow-hidden">
        <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <li key={copy} className="flex" aria-hidden={copy === 1}>
              {items.map((item) => (
                <Link
                  key={`${copy}-${item.href}`}
                  href={item.href}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="pr-2 text-[15px] leading-[30px] whitespace-nowrap text-body hover:text-ink hover:underline"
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