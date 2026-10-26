import type { Role } from "../types";

export type Permission =
  | "content.write"    // create/edit drafts
  | "content.publish"  // publish, schedule, archive
  | "content.delete"
  | "media.manage"
  | "settings.edit"    // homepage, popup, nav, footer
  | "users.manage";

const MAP: Record<Role, Permission[]> = {
  admin: [
    "content.write",
    "content.publish",
    "content.delete",
    "media.manage",
    "settings.edit",
    "users.manage",
  ],
  editor: ["content.write", "content.publish", "content.delete", "media.manage"],
  author: ["content.write"],
};

export function can(role: Role | undefined, permission: Permission) {
  return !!role && MAP[role].includes(permission);
}