"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import OfferCard from "./offerCard";
import { markDismissed, pickOffer, wasDismissed } from "../../lib/offers/match";
import type { OfferDoc } from "../../lib/types";

interface Props {
  offers: OfferDoc[];
  categorySlugs: string[];
}

export function SiteOffer({ offers, categorySlugs }: Props) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<{ offer: OfferDoc; path: string } | null>(null);

  // the popup belongs to the page it opened on, so it disappears when you navigate
  const shown = active && active.path === pathname ? active.offer : null;

  // decide whether, and when, this page shows an offer
  useEffect(() => {
    const offer = pickOffer(offers, pathname, categorySlugs);
    if (!offer || wasDismissed(offer)) return;

    const show = () => {
      if (!wasDismissed(offer)) setActive({ offer, path: pathname });
    };
    const timer = window.setTimeout(show, Math.max(0, offer.delaySeconds) * 1000);
    const onLeave = (event: MouseEvent) => {
      if (event.clientY <= 0) show();
    };
    if (offer.exitIntent) document.addEventListener("mouseout", onLeave);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [offers, pathname, categorySlugs]);

  const close = useCallback(() => {
    if (shown) markDismissed(shown);
    setActive(null);
  }, [shown]);

  // keyboard, scroll lock and focus while it is open
  useEffect(() => {
    if (!shown) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab" || !dialog.current) return;

      const items = Array.from(
        dialog.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const here = document.activeElement;

      if (event.shiftKey && (here === first || here === dialog.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && here === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [shown, close]);

  if (!shown) return null;

  const hasMedia = !!shown.media?.src;

  return (
    <div className="fixed inset-0 z-[70] animate-offer-fade overflow-y-auto bg-ink/60 backdrop-blur-sm motion-reduce:animate-none">
      <div
        className="flex min-h-full items-center justify-center p-4"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-labelledby="site-offer-title"
          tabIndex={-1}
          className={`w-full animate-offer-in outline-none motion-reduce:animate-none ${
            hasMedia ? "max-w-3xl" : "max-w-md"
          }`}
        >
          <OfferCard
            offer={shown}
            titleId="site-offer-title"
            onClose={close}
            onCta={() => markDismissed(shown)}
          />
        </div>
      </div>
    </div>
  );
}