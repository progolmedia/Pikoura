"use client"; 

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import Logo from "../ui/logo";
import { NAV_LINKS } from "../../lib/navigation";

export default function Header() {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-[14px]">
      {/* Mobile: 14px side gutter. Desktop (lg): 28px. */}
      <div className="mx-auto flex h-[62px] max-w-[1440px] items-center justify-between px-3.5 lg:px-7">
        <Logo />

        {/* Desktop navigation: hidden on mobile */}
        <nav
          aria-label="Primary navigation"
          className="hidden flex-1 items-center justify-center gap-[17px] lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-[22px] text-xs font-semibold text-ink after:absolute after:bottom-4 after:left-0 after:h-px after:w-0 after:bg-ink after:transition-all hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open search"
            className="grid size-10 place-items-center rounded-full transition-colors hover:bg-ink/5"
          >
            <Search className="size-5" strokeWidth={1.5} />
          </button>

          {/* Menu button: mobile only */}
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

      {/* Mobile menu panel */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-line px-3.5 pb-4 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-3 text-sm font-semibold text-ink last:border-b-0"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
