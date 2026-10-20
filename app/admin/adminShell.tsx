"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

const GROUPS = [
  {
    label: "Home page",
    links: [
      { href: "/admin", label: "Overview" },
      { href: "/admin/trending", label: "Trending" },
      { href: "/admin/hero", label: "Hero" },
      { href: "/admin/picks", label: "Editor's picks" },
      { href: "/admin/health", label: "Health block" },
      { href: "/admin/magazine", label: "Gadgets, Beauty, Meals" },
    ],
  },
  {
    label: "Stories",
    links: [
      { href: "/admin/posts", label: "Posts" },
      { href: "/admin/topics", label: "Topics" },
      { href: "/admin/roundups", label: "Best-of lists" },
      { href: "/admin/reviews", label: "Reviews" },
    ],
  },
  {
    label: "Site",
    links: [
      { href: "/admin/offer", label: "Popup" },
      { href: "/admin/subscribers", label: "Briefing list" },
    ],
  },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const writing = pathname.startsWith("/admin/posts/") && pathname !== "/admin/posts";

  function onSearch(event: React.FormEvent) {
    event.preventDefault();
    const next = new URLSearchParams(params.toString());
    if (q.trim()) next.set("q", q.trim());
    else next.delete("q");
    router.push(`${pathname}?${next.toString()}`);
  }

  return (
    <div className="min-h-screen bg-[#f7f6f3] text-ink lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-line bg-surface lg:min-h-screen lg:border-r lg:border-b-0">
        <div className="px-6 pt-7 pb-4">
          <p className="font-serif text-[28px] leading-none">The Brief</p>
          <p className="pt-2 text-[10px] tracking-[0.2em] text-subtle uppercase">Desk</p>
        </div>
        <nav className="flex gap-6 overflow-x-auto px-4 pb-4 lg:block lg:px-3 lg:pb-8">
          {GROUPS.map((group) => (
            <div key={group.label} className="shrink-0 lg:pt-6">
              <p className="px-3 pb-2 text-[10px] font-bold tracking-[0.16em] text-subtle uppercase">
                {group.label}
              </p>
              <div className="flex gap-1 lg:grid">
                {group.links.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`rounded-md px-3 py-2 text-sm whitespace-nowrap ${
                        active ? "bg-ink text-paper" : "text-body hover:bg-ink/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      <div className="min-w-0">
        {!writing && (
          <form onSubmit={onSearch} className="flex h-14 items-center gap-3 border-b border-line px-6">
            <Search className="size-4 text-subtle" strokeWidth={1.5} />
            <input
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Search this list"
              className="w-full bg-transparent text-sm outline-none placeholder:text-subtle"
            />
          </form>
        )}
        <div className={writing ? "" : "px-6 py-8"}>{children}</div>
      </div>
    </div>
  );
}