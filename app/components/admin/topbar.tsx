"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, LogOut, Menu } from "lucide-react";
import { useAuth } from "../../lib/auth/authProvider";

export default function Topbar({ onMenu }: { onMenu: () => void }) {
  const { profile, signOut } = useAuth();
  const router = useRouter();

  const initials = (profile?.name ?? "")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  async function onSignOut() {
    await signOut();
    router.replace("/login");
  }

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-paper/90 px-4 backdrop-blur-[14px] md:px-8">
      <button
        type="button"
        aria-label="Open menu"
        onClick={onMenu}
        className="grid size-10 place-items-center rounded-full hover:bg-ink/5 lg:hidden"
      >
        <Menu className="size-5" strokeWidth={1.5} />
      </button>

      <Link
        href="/"
        target="_blank"
        className="ml-auto inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase"
      >
        View site <ExternalLink className="size-3.5" strokeWidth={1.5} />
      </Link>

      <div className="flex items-center gap-3 border-l border-line pl-4">
        <span className="grid size-9 place-items-center rounded-full bg-primary text-xs font-semibold text-cream">
          {initials || "?"}
        </span>
        <span className="hidden text-left leading-tight sm:block">
          <span className="block text-sm font-medium">{profile?.name}</span>
          <span className="block text-[10px] tracking-widest text-subtle uppercase">
            {profile?.role}
          </span>
        </span>
        <button
          type="button"
          aria-label="Sign out"
          onClick={onSignOut}
          className="grid size-9 place-items-center rounded-full hover:bg-ink/5"
        >
          <LogOut className="size-4" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}