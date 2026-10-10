"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState<string>("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: send `email` to Firebase (e.g. an API route that writes to Firestore)
    console.log("Subscribe:", email);
    setEmail("");
  }

  return (
    <section className="mx-auto max-w-[1099px] px-3.5 py-16 lg:px-5 lg:py-[90px]">
      <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-[90px]">
        <div>
          <p className="h-6 pt-[6.5px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.5px] text-ink">
            The Brief, delivered
          </p>
          <h2 className="pt-[11px] font-serif text-[40px] font-medium leading-[42px] text-ink lg:text-[49.46px] lg:leading-[46.98px]">
            Better decisions,
            <em className="block font-normal text-primary">once a week.</em>
          </h2>
        </div>

        <div>
          <p className="max-w-[530px] text-base leading-[24.8px] text-subtle">
            Our editors&apos; most useful reviews, comparisons and practical
            advice. No noise, no daily deluge.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-4 flex h-[57px] items-center border-b border-ink"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="h-full min-w-0 flex-1 bg-transparent px-[3px] text-base text-ink outline-none placeholder:text-ink/50"
            />
            <button
              type="submit"
              className="flex h-full shrink-0 items-center gap-4 text-[10px] font-bold uppercase leading-[15px] tracking-[0.9px] text-ink"
            >
              Join the briefing
              <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
            </button>
          </form>

          <p className="pt-[13px] text-[9px] leading-[13.5px] text-subtle">
            By subscribing, you agree to our privacy policy.
          </p>
        </div>
      </div>
    </section>
  );
}