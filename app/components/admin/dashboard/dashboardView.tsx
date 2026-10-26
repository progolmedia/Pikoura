"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { useAuth } from "../../../lib/auth/authProvider";
import {
  getDashboardStats,
  getRecentArticles,
  type DashboardStats,
} from "../../../lib/admin/stats";
import type { ArticleDoc, ArticleKind } from "../../../lib/types";
import PageHeader from "../ui/pageHeader";
import StatCard from "../ui/statCard";
import StatusBadge from "../ui/statusBadge";

const KIND_LABEL: Record<ArticleKind, string> = {
  review: "Review",
  roundup: "Best-of",
  guide: "Guide",
};

function formatDate(ms: number) {
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function DashboardView() {
  const { profile } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recent, setRecent] = useState<ArticleDoc[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboardStats().then(setStats).catch(() => setError("Could not load the numbers."));
    getRecentArticles().then(setRecent).catch(() => setError("Could not load recent articles."));
  }, []);

  const firstName = profile?.name?.split(" ")[0] ?? "";

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title={`Welcome back${firstName ? `, ${firstName}` : ""}`}
        description="A quick look at what is published, what is in progress, and what changed recently."
      />

      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}

      <section className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Published" value={stats?.published ?? null} />
        <StatCard label="Drafts" value={stats?.drafts ?? null} />
        <StatCard label="Scheduled" value={stats?.scheduled ?? null} />
        <StatCard label="Categories" value={stats?.categories ?? null} />
        <StatCard label="Reviews" value={stats?.reviews ?? null} />
        <StatCard label="Best-of pages" value={stats?.roundups ?? null} />
        <StatCard label="Guides" value={stats?.guides ?? null} />
        <StatCard label="Subscribers" value={stats?.subscribers ?? null} />
      </section>

      <section className="mt-12">
        <h2 className="border-b border-line pb-3 font-serif text-3xl">Recently edited</h2>

        {recent === null ? (
          <p className="py-6 text-sm text-subtle">Loading…</p>
        ) : recent.length === 0 ? (
          <p className="py-6 text-sm text-subtle">Nothing here yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="text-[11px] tracking-widest text-subtle uppercase">
                  <th className="py-3 pr-4 font-medium">Title</th>
                  <th className="px-4 py-3 font-medium">Type</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Updated</th>
                  <th className="py-3 pl-4" />
                </tr>
              </thead>
              <tbody>
                {recent.map((a) => (
                  <tr key={a.slug} className="border-t border-line">
                    <td className="py-4 pr-4 font-medium">{a.title}</td>
                    <td className="px-4 py-4 text-body">{KIND_LABEL[a.kind]}</td>
                    <td className="px-4 py-4 text-body capitalize">
                      {a.categorySlug.replace(/-/g, " ")}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={a.status} />
                    </td>
                    <td className="px-4 py-4 text-subtle">{formatDate(a.updatedAt)}</td>
                    <td className="py-4 pl-4 text-right">
                      {a.status === "published" && (
                        <Link
                          href={`/${a.categorySlug}/${a.slug}`}
                          target="_blank"
                          aria-label={`View ${a.title} on the site`}
                          className="inline-grid size-8 place-items-center hover:bg-ink/5"
                        >
                          <ExternalLink className="size-4" strokeWidth={1.5} />
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}