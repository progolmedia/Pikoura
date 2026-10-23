"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { collection, limit, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../../../lib/firebase";
import type { Pick } from "../../../admin/roundupForm";

type Roundup = {
  title: string;
  titleItalic?: string;
  dek?: string;
  summary?: string;
  evaluated?: string;
  category: string;
  topic: string;
  picks: Pick[];
};

export default function BestOfPage() {
  const { category, slug } = useParams<{ category: string; slug: string }>();
  const [data, setData] = useState<Roundup | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const href = `/${category}/${slug}/best-of`;
    return onSnapshot(query(collection(db, "roundups"), where("href", "==", href), limit(1)), (snap) => {
      setData(snap.empty ? null : (snap.docs[0].data() as Roundup));
      setMissing(snap.empty);
    });
  }, [category, slug]);

  if (!data && missing) return <p className="px-6 py-24 font-serif text-3xl">This list is not published.</p>;
  if (!data) return <p className="px-6 py-24 text-sm text-subtle">Loading…</p>;

  const paragraphs = (data.summary ?? "").split("\n").map((line) => line.trim()).filter(Boolean);

  return (
    <article className="mx-auto max-w-3xl px-3.5 py-16">
      <p className="text-[11px] font-bold tracking-[0.16em] text-primary uppercase">
        <Link href={`/${category}`}>{category.replaceAll("-", " ")}</Link>
        {" / "}
        <Link href={`/${category}/${slug}`}>{slug.replaceAll("-", " ")}</Link>
      </p>
      <h1 className="pt-3 font-serif text-4xl leading-none lg:text-6xl">
        {data.title}{" "}
        {data.titleItalic && <em className="font-normal text-primary">{data.titleItalic}</em>}
      </h1>
      {data.dek && <p className="pt-5 text-lg leading-8 text-body">{data.dek}</p>}
      {data.evaluated && <p className="pt-3 text-xs text-subtle">{data.evaluated}</p>}

      <div className="mt-8 space-y-4 text-sm leading-7 text-body">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <ol className="mt-12 border-t border-line">
        {data.picks.map((pick, index) => (
          <li key={`${pick.name}-${index}`} className={`border-b border-line py-6 ${pick.featured ? "bg-sage px-4" : ""}`}>
            <p className="text-[11px] font-bold tracking-[0.14em] text-primary uppercase">
              {String(index + 1).padStart(2, "0")} · {pick.bestFor}
            </p>
            <h2 className="pt-2 font-serif text-3xl">{pick.name}</h2>
            <p className="pt-2 text-sm text-subtle">{pick.score} / 5 · {pick.price}</p>
            {pick.summary && <p className="pt-3 text-sm leading-6 text-body">{pick.summary}</p>}
            {pick.reasons && (
              <p className="pt-2 text-sm text-ink">{pick.reasons}</p>
            )}
            {pick.visitHref && (
              <a href={pick.visitHref} className="mt-3 inline-block text-xs font-bold tracking-wide uppercase">Visit</a>
            )}
          </li>
        ))}
      </ol>
    </article>
  );
}