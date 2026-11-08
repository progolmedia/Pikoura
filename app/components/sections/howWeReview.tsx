import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LinkButton from "../ui/linkButton";
import { SHOW_NUMBERS } from "../../lib/display";

const STEPS = [
  { title: "Research", text: "We identify the questions, evidence and details that matter." },
  { title: "Compare", text: "We assess the market using consistent, transparent criteria." },
  { title: "Evaluate", text: "Editors weigh performance, experience, value and limitations." },
  { title: "Recommend", text: "We explain who each option is—and is not—right for." },
];

const POLICIES = [
  { label: "Editorial Policy", href: "/editorial-policy" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
  { label: "Medical Review", href: "/medical-review" },
  { label: "Corrections Policy", href: "/corrections-policy" },
];

export default function HowWeReview() {
  return (
    <section className="bg-ink py-16 lg:py-28">
      <div className="mx-auto max-w-[1099px] px-3.5 lg:px-5">
        {/* Top: text on the left, 4 steps on the right */}
        <div className="grid gap-12 lg:grid-cols-[380fr_569fr] lg:gap-x-[110px]">
          <div>
            <p className="h-6 pt-[6.5px] text-[10px] font-bold uppercase leading-[15px] tracking-[1.5px] text-cream">
              The standard behind every story
            </p>
            <h2 className="pt-[17px] font-serif text-[40px] font-medium leading-[40px] text-cream lg:text-[49.46px] lg:leading-[48.47px]">
              Good advice starts with{" "}
              <em className="block font-normal text-mint">a better process.</em>
            </h2>
            <p className="max-w-[500px] pb-[30px] pt-[23px] text-base leading-[26.4px] text-dark-body">
              Our recommendations are shaped by research, expert context, careful
              comparison and clear editorial judgment. Commercial relationships
              never determine our verdicts.
            </p>
            <LinkButton href="/how-we-review" variant="light">
              How we review
            </LinkButton>
          </div>

          <ol className="border-t border-dark-line">
            {STEPS.map((step, i) => (
              <li
                key={`${step.title}-${i}`}
                className={`grid border-b border-dark-line py-[25px] ${
                  SHOW_NUMBERS ? "grid-cols-[40px_1fr] lg:grid-cols-[50px_1fr]" : ""
                }`}
              >
                {SHOW_NUMBERS && (
                  <span className="font-serif text-[13px] font-medium text-mint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
                <div>
                  <h3 className="font-serif text-[27px] font-medium text-cream">
                    {step.title}
                  </h3>
                  <p className="pt-1.5 text-[13px] leading-[19.5px] text-dark-body">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Bottom: 4 policy links. 2x2 on mobile, one row on desktop */}
        <nav
          aria-label="Editorial policies"
          className="mt-12 grid grid-cols-2 border-y border-dark-line lg:mt-[65px] lg:grid-cols-4"
        >
          {POLICIES.map((p, i) => (
            <Link
              key={p.href}
              href={p.href}
              className={`flex h-[58px] items-center justify-between border-dark-line pr-[18px] text-[11px] leading-[16.5px] text-white hover:text-mint lg:border-r ${
                i % 2 === 0 ? "border-r" : ""
              } ${i < 2 ? "border-b lg:border-b-0" : ""} ${
                i % 2 === 1 ? "pl-4" : ""
              } ${i === 0 ? "lg:pl-0" : "lg:pl-5"}`}
            >
              {p.label}
              <ArrowRight className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}