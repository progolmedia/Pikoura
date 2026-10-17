"use client";

import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { SITE_OFFER } from "../../lib/site-offer";

const STORAGE_KEY = "brief-offer-dismissed";

export function SiteOffer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!SITE_OFFER.enabled) return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const show = () => {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
      setOpen(true);
    };

    const onLeave = (event: MouseEvent) => {
      if (event.clientY <= 0) show();
    };

    const timer = window.setTimeout(show, 20000);
    document.addEventListener("mouseout", onLeave);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseout", onLeave);
    };
  }, []);

  function close() {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/50 px-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-offer-title"
        className="relative w-full max-w-md rounded-3xl bg-surface px-8 py-10 text-center shadow-xl"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute top-4 right-4 grid size-9 place-items-center rounded-full border border-primary text-primary"
        >
          <X className="size-4" />
        </button>

        <p className="mx-auto w-fit rounded-md bg-primary px-3 py-1 text-sm font-semibold text-cream">
          {SITE_OFFER.score}
          <span className="font-normal text-cream/80">/{SITE_OFFER.scoreOutOf}</span>
        </p>

        <h2 id="site-offer-title" className="mt-5 font-serif text-3xl leading-tight">
          {SITE_OFFER.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-body">{SITE_OFFER.body}</p>

        <a
          href={SITE_OFFER.href}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-rating px-4 py-3 text-sm font-semibold text-cream"
        >
          {SITE_OFFER.cta} <ArrowRight className="size-4" />
        </a>

        <button type="button" onClick={close} className="mt-4 text-sm text-ink underline">
          {SITE_OFFER.dismiss}
        </button>
      </div>
    </div>
  );
}