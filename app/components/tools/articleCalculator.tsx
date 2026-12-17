import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { findCalculator } from "../../lib/calculators";
import WeightLossCalculator from "./weightLossCalculator";

/** The calculator an editor picked for this article, or nothing. */
export default function ArticleCalculator({ id, className = "" }: { id?: string; className?: string }) {
  const calc = findCalculator(id);
  if (!calc) return null;

  return (
    <section id="calculator" className={`scroll-mt-24 ${className}`} aria-labelledby="calculator-heading">
      <p className="text-[11px] font-bold tracking-[0.88px] text-primary uppercase">Free calculator</p>
      <h2 id="calculator-heading" className="mt-2 font-serif text-3xl text-ink md:text-4xl">
        {calc.heading}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-body">{calc.intro}</p>
      <div className="mt-6">{calc.id === "weight-loss-percentage" && <WeightLossCalculator />}</div>
      <Link
        href={calc.href}
        className="mt-4 inline-flex items-center gap-2 border-b border-ink pb-1 text-[11px] font-bold tracking-[0.88px] text-ink uppercase"
      >
        How it works, charts and FAQ <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
      </Link>
    </section>
  );
}
