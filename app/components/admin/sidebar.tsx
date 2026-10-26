"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../ui/logo";
import { useAuth } from "../../lib/auth/authProvider";
import { can } from "../../lib/auth/roles";
import { ADMIN_NAV } from "./navConfig";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: Props) {
  const pathname = usePathname();
  const { profile } = useAuth();

  const groups = ADMIN_NAV.map((group) => ({
    ...group,
    items: group.items.filter((item) => !item.permission || can(profile?.role, item.permission)),
  })).filter((group) => group.items.length > 0);

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-30 bg-ink/50 lg:hidden" onClick={onClose} aria-hidden />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-footer text-footer-fg transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-footer-line px-6 py-6">
          <Logo variant="light" />
          <p className="mt-2 text-[10px] tracking-[0.18em] text-footer-label uppercase">
            Editorial desk
          </p>
        </div>

        <nav aria-label="Admin" className="flex-1 overflow-y-auto px-3 py-5">
          {groups.map((group, i) => (
            <div key={group.title ?? i} className={i > 0 ? "mt-6" : ""}>
              {group.title && (
                <p className="px-3 pb-2 text-[10px] font-bold tracking-[0.18em] text-footer-label uppercase">
                  {group.title}
                </p>
              )}
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const Icon = item.icon;

                  if (!item.ready) {
                    return (
                      <li key={item.href}>
                        <span className="flex cursor-not-allowed items-center gap-3 px-3 py-2.5 text-sm text-footer-note">
                          <Icon className="size-4" strokeWidth={1.5} />
                          {item.label}
                          <span className="ml-auto border border-footer-line px-1.5 py-0.5 text-[9px] tracking-widest uppercase">
                            Soon
                          </span>
                        </span>
                      </li>
                    );
                  }

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${
                          active
                            ? "bg-white/10 text-white"
                            : "text-footer-fg hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <Icon className="size-4" strokeWidth={1.5} />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}