"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import Logo from "../ui/logo";
import SearchOverlay from "../search/searchOverlay";
import type { NavLink } from "../../lib/types";

export default function Header({ links }: { links: NavLink[] }) {
  const [otherOpen, setOtherOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const exploreLinks = links.flatMap((l) =>
    l.children ? l.children : l.href ? [{ label: l.label, href: l.href }] : [],
  );
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-[14px]">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 lg:h-[62px] lg:px-7">
          <Logo />

          <nav
            aria-label="Primary navigation"
            className="hidden flex-1 items-center justify-center gap-[17px] lg:flex"
          >
            {links.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setOtherOpen(true)}
                  onMouseLeave={() => setOtherOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={otherOpen}
                    aria-haspopup="true"
                    className="relative flex items-center gap-1 py-[22px] text-xs font-semibold text-ink after:absolute after:bottom-4 after:left-0 after:h-px after:w-0 after:bg-ink after:transition-all hover:after:w-full"
                  >
                    {link.label}
                    <ChevronDown
                      className={`size-3.5 transition-transform ${otherOpen ? "rotate-180" : ""}`}
                      strokeWidth={2}
                    />
                  </button>

                  <div
                    className={`absolute left-1/2 top-full z-50 min-w-[180px] -translate-x-1/2 pt-1 ${
                      otherOpen ? "block" : "hidden"
                    }`}
                  >
                    <div role="menu" className="rounded-md border border-line bg-paper py-1 shadow-lg">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          role="menuitem"
                          className="block px-4 py-2.5 text-xs font-semibold text-ink hover:bg-ink/5"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  className="relative py-[22px] text-xs font-semibold text-ink after:absolute after:bottom-4 after:left-0 after:h-px after:w-0 after:bg-ink after:transition-all hover:after:w-full"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center">
            <button
              type="button"
              aria-label="Open search"
              onClick={() => setSearchOpen(true)}
              className="hidden size-10 place-items-center rounded-full transition-colors hover:bg-ink/5 lg:grid"
            >
              <Search className="size-5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              aria-label={searchOpen ? "Close menu" : "Open menu"}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(true)}
              className="grid size-11 place-items-center rounded-full transition-colors hover:bg-ink/5 lg:hidden"
            >
              {searchOpen ? (
                <X className="size-5" strokeWidth={1.5} />
              ) : (
                <Menu className="size-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {searchOpen && <SearchOverlay exploreLinks={exploreLinks} onClose={() => setSearchOpen(false)} />}
    </>
  );
}