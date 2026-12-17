import Link from "next/link";
import type { PageDoc } from "../../lib/types";
import { tidyLinks } from "../../lib/links";

export function StaticPage({ page }: { page: PageDoc }) {
  const updated = new Date(page.updatedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
        <p className="text-[11px] tracking-widest text-subtle uppercase">
          <Link href="/">Home</Link> / {page.title}
        </p>
        <h1 className="mt-8 font-serif text-5xl leading-tight md:text-6xl">{page.title}</h1>
        <p className="mt-4 text-xs text-subtle">Last updated {updated}</p>
        <div className="rich-text mt-10" dangerouslySetInnerHTML={{ __html: tidyLinks(page.bodyHtml, "reference") }} />
      </div>
    </article>
  );
}