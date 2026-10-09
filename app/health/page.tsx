import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Health",
};

export default function HealthPage() {
  return (
    <section className="mx-auto max-w-[1099px] px-3.5 py-9 lg:px-5">
      <nav aria-label="Breadcrumb" className="text-xs text-subtle">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Health</span>
      </nav>

      <p className="mt-16 text-[10px] font-bold uppercase tracking-[1.5px] text-primary">
        Health
      </p>
      <h1 className="mt-1 max-w-[719px] font-serif text-5xl font-medium text-ink lg:text-[65.94px] lg:leading-[60px] lg:tracking-[-3.63px]">
        Health services &amp; products, responsibly researched
      </h1>
      <p className="mt-6 max-w-[660px] text-lg leading-[29.7px] text-body">
        Clear, careful guidance for complex health decisions.
      </p>
    </section>
  );
}
