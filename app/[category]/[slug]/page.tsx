"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { collection, limit, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../../lib/firebase";

type Post = {
  title: string;
  category: string;
  excerpt?: string;
  image?: string;
  body?: string;
  readTime?: string;
  topic?: string;
  href: string;
  updated?: { toDate?: () => Date };
};

type Topic = { title: string; blurb?: string; category: string };

type Review = {
  title: string;
  dek?: string;
  score?: string;
  verdict?: string;
  price?: string;
  visitHref?: string;
  image?: string;
  pros?: string;
  cons?: string;
  body?: string;
  category: string;
  topic?: string;
  href: string;
};

function lines(value?: string) {
  return (value ?? "").split("\n").map((line) => line.trim()).filter(Boolean);
}

export default function StoryPage() {
  const { category, slug } = useParams<{ category: string; slug: string }>();
  const href = `/${category}/${slug}`;
  const [review, setReview] = useState<Review | null>(null);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [post, setPost] = useState<Post | null>(null);
  const [related, setRelated] = useState<Post[]>([]);
  const [relatedReviews, setRelatedReviews] = useState<Review[]>([]);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const reviewUnsub = onSnapshot(query(collection(db, "reviews"), where("href", "==", href), limit(1)), (snap) => {
      setReview(snap.empty ? null : (snap.docs[0].data() as Review));
    });
    const topicUnsub = onSnapshot(query(collection(db, "topics"), where("href", "==", href), limit(1)), (snap) => {
      setTopic(snap.empty ? null : (snap.docs[0].data() as Topic));
      setChecked(true);
    });
    const postUnsub = onSnapshot(query(collection(db, "posts"), where("category", "==", category)), (snap) => {
      const rows = snap.docs.map((doc) => doc.data() as Post);
      setPost(rows.find((row) => row.href === href) ?? null);
      setRelated(rows.filter((row) => row.topic === slug));
    });
    const listUnsub = onSnapshot(query(collection(db, "reviews"), where("category", "==", category)), (snap) => {
      setRelatedReviews(snap.docs.map((doc) => doc.data() as Review).filter((row) => row.topic === slug && row.href !== href));
    });
    return () => {
      reviewUnsub();
      topicUnsub();
      postUnsub();
      listUnsub();
    };
  }, [category, slug, href]);

  if (review) {
    return (
      <article className="mx-auto max-w-3xl px-3.5 py-16">
        <p className="text-[11px] font-bold tracking-[0.16em] text-primary uppercase">{review.category.replaceAll("-", " ")}</p>
        <h1 className="pt-3 font-serif text-4xl leading-none lg:text-6xl">{review.title}</h1>
        {review.dek && <p className="pt-5 text-lg leading-8 text-body">{review.dek}</p>}
        {review.score && <p className="mt-4 w-fit bg-primary px-3 py-1 text-sm font-semibold text-cream">{review.score} / 5</p>}
        {review.image && <img src={review.image} alt="" className="mt-8 aspect-[16/9] w-full object-cover" />}
        {review.verdict && <p className="mt-8 font-serif text-2xl leading-snug">{review.verdict}</p>}
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase">Pros</p>
            <ul className="mt-3 space-y-2 text-sm text-body">{lines(review.pros).map((line) => <li key={line}>{line}</li>)}</ul>
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase">Cons</p>
            <ul className="mt-3 space-y-2 text-sm text-body">{lines(review.cons).map((line) => <li key={line}>{line}</li>)}</ul>
          </div>
        </div>
        {(review.price || review.visitHref) && (
          <p className="mt-8 text-sm">
            {review.price}
            {review.visitHref && <a href={review.visitHref} className="ml-4 font-bold tracking-wide uppercase">Visit</a>}
          </p>
        )}
        <div className="mt-8 space-y-4 text-[17px] leading-8 text-body">
          {lines(review.body).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </article>
    );
  }

  if (topic) {
    return (
      <article className="mx-auto max-w-3xl px-3.5 py-16 lg:py-24">
        <p className="text-[11px] font-bold tracking-[0.16em] text-primary uppercase">{topic.category.replaceAll("-", " ")}</p>
        <h1 className="pt-3 font-serif text-5xl tracking-[-0.03em]">{topic.title}</h1>
        {topic.blurb && <p className="pt-4 text-lg leading-8 text-body">{topic.blurb}</p>}
        <ul className="mt-10 border-t border-line">
          {relatedReviews.map((item) => (
            <li key={item.href} className="border-b border-line py-5">
              <p className="text-[11px] font-bold tracking-[0.14em] text-primary uppercase">Review</p>
              <Link href={item.href} className="font-serif text-2xl">{item.title}</Link>
            </li>
          ))}
          {related.map((item) => (
            <li key={item.href} className="border-b border-line py-5">
              <Link href={item.href} className="font-serif text-2xl">{item.title}</Link>
              {item.excerpt && <p className="pt-2 text-sm text-subtle">{item.excerpt}</p>}
            </li>
          ))}
          {related.length === 0 && relatedReviews.length === 0 && <li className="py-8 text-sm text-subtle">No stories in this topic yet.</li>}
        </ul>
        <Link href={`${href}/best-of`} className="mt-8 inline-block text-xs font-bold tracking-wide uppercase">Best-of list</Link>
      </article>
    );
  }

  if (!post && checked) {
    return (
      <div className="mx-auto max-w-3xl px-3.5 py-24">
        <p className="font-serif text-3xl">This story is not published.</p>
        <Link href={`/${category}`} className="mt-6 inline-block text-sm underline">Back</Link>
      </div>
    );
  }

  if (!post) return <div className="px-3.5 py-24 text-sm text-subtle">Loading…</div>;

  const date = post.updated?.toDate?.()?.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  return (
    <article className="mx-auto max-w-3xl px-3.5 py-16 lg:py-24">
      <p className="text-[11px] font-bold tracking-[0.16em] text-primary uppercase">{post.category.replaceAll("-", " ")}</p>
      <h1 className="pt-3 font-serif text-4xl leading-none tracking-[-0.03em] lg:text-6xl">{post.title}</h1>
      {post.excerpt && <p className="pt-5 text-lg leading-8 text-body">{post.excerpt}</p>}
      <p className="pt-4 text-xs text-subtle">{post.readTime}{date ? ` · ${date}` : ""}</p>
      {post.image && <img src={post.image} alt="" className="mt-8 aspect-[16/9] w-full object-cover" />}
      {post.body && (
        <div
          className="pt-8 text-[17px] leading-8 text-body [&_a]:text-ink [&_a]:underline [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:text-ink [&_img]:my-8 [&_img]:w-full [&_li]:mt-2 [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-4 [&_strong]:font-semibold [&_strong]:text-ink"
          dangerouslySetInnerHTML={{ __html: post.body }}
        />
      )}
    </article>
  );
}