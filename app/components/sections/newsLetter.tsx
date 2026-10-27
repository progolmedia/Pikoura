"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { subscribe } from "../../lib/subscribe";

type Status = "idle" | "sending" | "done" | "invalid" | "error";

const MESSAGE: Record<Exclude<Status, "idle" | "sending">, string> = {
  done: "Thanks. You're on the list.",
  invalid: "Please enter a valid email address.",
  error: "Something went wrong. Please try again.",
};

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    // Bots fill in hidden fields. Pretend it worked and save nothing.
    if (trap) {
      setStatus("done");
      setEmail("");
      return;
    }

    setStatus("sending");
    try {
      const result = await subscribe(email);
      if (result === "invalid") {
        setStatus("invalid");
        return;
      }
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="mx-auto max-w-[1099px] px-3.5 py-16 lg:px-5 lg:py-[90px]">
      <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-[90px]">
        <div>
          <p className="h-6 pt-[6.5px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.5px] text-ink">
            Pikoura, delivered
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
            noValidate
            className="relative mt-4 flex h-[57px] items-center border-b border-ink"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "sending") setStatus("idle");
              }}
              placeholder="Your email address"
              className="h-full min-w-0 flex-1 bg-transparent px-[3px] text-base text-ink outline-none placeholder:text-ink/50"
            />

            {/* hidden trap field for bots */}
            <input
              type="text"
              name="website"
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="absolute -left-[9999px] size-0 opacity-0"
            />

            <button
              type="submit"
              disabled={status === "sending"}
              className="flex h-full shrink-0 items-center gap-4 text-[10px] font-bold uppercase leading-[15px] tracking-[0.9px] text-ink disabled:opacity-60"
            >
              Join the pikoura
              {status === "sending" ? (
                <Loader2 className="size-4 animate-spin" aria-hidden />
              ) : (
                <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
              )}
            </button>
          </form>

          <p role="status" className="pt-[13px] text-[9px] leading-[13.5px] text-subtle">
            {status === "idle" || status === "sending" ? (
              <>
                By subscribing, you agree to our{" "}
                <Link href="/privacy" className="underline">
                  privacy policy
                </Link>
                .
              </>
            ) : (
              MESSAGE[status]
            )}
          </p>
        </div>
      </div>
    </section>
  );
}