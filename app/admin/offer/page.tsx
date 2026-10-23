"use client";

import { useEffect, useState } from "react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { ArrowRight } from "lucide-react";
import { db } from "../../lib/firebase";
import { SITE_OFFER } from "../../lib/site-offer";

type Offer = typeof SITE_OFFER;

const ref = doc(db, "settings", "offer");

export default function OfferAdmin() {
  const [offer, setOffer] = useState<Offer>(SITE_OFFER);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    return onSnapshot(ref, (snap) => {
      if (snap.exists()) setOffer({ ...SITE_OFFER, ...(snap.data() as Offer) });
    });
  }, []);

  function set<K extends keyof Offer>(key: K, value: Offer[K]) {
    setOffer((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    await setDoc(ref, offer);
    setSaved(true);
  }

  const field = "w-full border-b border-line bg-transparent py-3 text-sm outline-none placeholder:text-subtle";

  return (
    <form onSubmit={save} className="mx-auto grid max-w-5xl items-start gap-16 lg:grid-cols-[1fr_340px]">
      <div>
        <p className="text-[11px] font-bold tracking-[0.16em] text-primary uppercase">Site</p>
        <h1 className="pt-2 font-serif text-5xl tracking-[-0.03em]">Popup</h1>
        <p className="max-w-md pt-3 text-sm leading-6 text-body">
          Shown once per visit, when the pointer leaves the page or after 20 seconds.
        </p>

        <label className="mt-10 flex items-center gap-3 text-sm">
          <input type="checkbox" checked={offer.enabled} onChange={(event) => set("enabled", event.target.checked)} />
          Show on the site
        </label>

        <div className="mt-8 grid gap-6 sm:grid-cols-[8rem_8rem]">
          <label className="block text-[10px] font-bold tracking-[0.14em] text-subtle uppercase">
            Score
            <input className={field} value={offer.score} onChange={(event) => set("score", event.target.value)} />
          </label>
          <label className="block text-[10px] font-bold tracking-[0.14em] text-subtle uppercase">
            Out of
            <input className={field} value={offer.scoreOutOf} onChange={(event) => set("scoreOutOf", event.target.value)} />
          </label>
        </div>

        <label className="mt-6 block text-[10px] font-bold tracking-[0.14em] text-subtle uppercase">
          Title
          <input className={`${field} font-serif text-2xl`} value={offer.title} onChange={(event) => set("title", event.target.value)} />
        </label>
        <label className="mt-6 block text-[10px] font-bold tracking-[0.14em] text-subtle uppercase">
          Text
          <textarea className={`${field} resize-none`} rows={4} value={offer.body} onChange={(event) => set("body", event.target.value)} />
        </label>
        <label className="mt-6 block text-[10px] font-bold tracking-[0.14em] text-subtle uppercase">
          Button
          <input className={field} value={offer.cta} onChange={(event) => set("cta", event.target.value)} />
        </label>
        <label className="mt-6 block text-[10px] font-bold tracking-[0.14em] text-subtle uppercase">
          Button link
          <input className={field} value={offer.href} onChange={(event) => set("href", event.target.value)} placeholder="https://" />
        </label>
        <label className="mt-6 block text-[10px] font-bold tracking-[0.14em] text-subtle uppercase">
        {/* Image link, optional */}
        <input
            className={field}
            value={offer.image}
            onChange={(event) => set("image", event.target.value)}
            placeholder="https://"
        />
        </label>
        <label className="mt-6 block text-[10px] font-bold tracking-[0.14em] text-subtle uppercase">
          Dismiss
          <input className={field} value={offer.dismiss} onChange={(event) => set("dismiss", event.target.value)} />
        </label>

        <button type="submit" className="mt-8 bg-ink px-5 py-2.5 text-xs font-bold tracking-wide text-paper uppercase">
          {saved ? "Saved" : "Save"}
        </button>
      </div>

      <aside className="rounded-3xl bg-surface px-8 py-10 text-center shadow-xl lg:sticky lg:top-6">
        <p className="mx-auto w-fit rounded-md bg-primary px-3 py-1 text-sm font-semibold text-cream">
          {offer.score}
          <span className="font-normal text-cream/80">/{offer.scoreOutOf}</span>
        </p>
        <h2 className="mt-5 font-serif text-3xl leading-tight">{offer.title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-body">{offer.body}</p>
        <p className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-rating px-4 py-3 text-sm font-semibold text-cream">
          {offer.cta} <ArrowRight className="size-4" />
        </p>
        <p className="mt-4 text-sm underline">{offer.dismiss}</p>
      </aside>
    </form>
  );
}