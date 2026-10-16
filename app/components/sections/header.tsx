"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import Logo from "../ui/logo";
import SearchOverlay from "../search/searchOverlay";
import { NAV_LINKS } from "../../lib/navigation";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [otherOpen, setOtherOpen] = useState(false);
  const [mobileOtherOpen, setMobileOtherOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-[14px]">
      <div className="mx-auto flex h-[62px] max-w-[1440px] items-center justify-between px-3.5 lg:px-7">
        <Logo />

        <nav
          aria-label="Primary navigation"
          className="hidden flex-1 items-center justify-center gap-[17px] lg:flex"
        >
          {NAV_LINKS.map((link) =>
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

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open search"
            onClick={() => setSearchOpen(true)}
            className="grid size-10 place-items-center rounded-full transition-colors hover:bg-ink/5"
          >
            <Search className="size-5" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((prev) => !prev)}
            className="grid size-10 place-items-center rounded-full transition-colors hover:bg-ink/5 lg:hidden"
          >
            {open ? (
              <X className="size-5" strokeWidth={1.5} />
            ) : (
              <Menu className="size-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-line px-3.5 pb-4 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <li key={link.label}>
                  <button
                    type="button"
                    aria-expanded={mobileOtherOpen}
                    onClick={() => setMobileOtherOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between border-b border-line py-3 text-sm font-semibold text-ink"
                  >
                    {link.label}
                    <ChevronDown
                      className={`size-4 transition-transform ${mobileOtherOpen ? "rotate-180" : ""}`}
                      strokeWidth={2}
                    />
                  </button>
                  {mobileOtherOpen && (
                    <ul className="bg-ink/[0.02]">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => {
                              setOpen(false);
                              setMobileOtherOpen(false);
                            }}
                            className="block border-b border-line py-3 pl-4 text-sm font-medium text-ink/80 last:border-b-0"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href!}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-3 text-sm font-semibold text-ink last:border-b-0"
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>
      )}

      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </header>
  );
}