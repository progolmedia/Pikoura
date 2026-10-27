import {
  FileText,
  Files,
  FolderTree,
  Home,
  Image as ImageIcon,
  LayoutDashboard,
  Mail,
  Megaphone,
  Settings,
  Star,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Permission } from "../../lib/auth/roles";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Hidden from roles that don't have this permission. */
  permission?: Permission;
  /** false = shown as "Soon" and not clickable. Set to true when the module exists. */
  ready: boolean;
}

export interface AdminNavGroup {
  title?: string;
  items: AdminNavItem[];
}

export const ADMIN_NAV: AdminNavGroup[] = [
  {
    items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard, ready: true }],
  },
  {
    title: "Content",
    items: [
      { label: "Articles", href: "/admin/articles", icon: FileText, permission: "content.write", ready: true },
      { label: "Pages", href: "/admin/pages", icon: Files, permission: "content.publish", ready: true },
      { label: "Reviews", href: "/admin/reviews", icon: Star, permission: "content.write", ready: false },
      { label: "Categories", href: "/admin/categories", icon: FolderTree, permission: "content.publish", ready: true },
      { label: "Authors", href: "/admin/authors", icon: UserRound, permission: "content.publish", ready: false },
    ],
  },
  {
    title: "Site",
    items: [
      { label: "Homepage", href: "/admin/homepage", icon: Home, permission: "settings.edit", ready: true },
      { label: "Offer popups", href: "/admin/offers", icon: Megaphone, permission: "settings.edit", ready: true },
      { label: "Media", href: "/admin/media", icon: ImageIcon, permission: "media.manage", ready: false },
      { label: "Site settings", href: "/admin/settings", icon: Settings, permission: "settings.edit", ready: true },
    ],
  },
  {
    title: "Audience",
    items: [
      { label: "Subscribers", href: "/admin/subscribers", icon: Mail, permission: "content.publish", ready: true },
      { label: "Users", href: "/admin/users", icon: Users, permission: "users.manage", ready: true },
    ],
  },
];