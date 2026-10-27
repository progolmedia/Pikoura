"use client";

import type { Role } from "../../../lib/types";

export const ROLE_INFO: { value: Role; label: string; text: string }[] = [
  {
    value: "admin",
    label: "Administrator",
    text: "Everything, including team members, the homepage, offers and site settings.",
  },
  {
    value: "editor",
    label: "Editor",
    text: "Writes, edits, publishes and deletes content. Manages categories, pages, media and subscribers.",
  },
  {
    value: "author",
    label: "Author",
    text: "Writes drafts and edits their own drafts. Can't publish.",
  },
];

interface Props {
  value: Role;
  onChange: (role: Role) => void;
  disabled?: boolean;
}

export default function RolePicker({ value, onChange, disabled }: Props) {
  return (
    <fieldset disabled={disabled} className="space-y-2">
      <legend className="sr-only">Role</legend>
      {ROLE_INFO.map((r) => (
        <label
          key={r.value}
          className={`flex cursor-pointer gap-3 border p-3 ${
            value === r.value ? "border-ink bg-surface" : "border-line"
          } ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
        >
          <input
            type="radio"
            name="role"
            value={r.value}
            checked={value === r.value}
            onChange={() => onChange(r.value)}
            className="mt-1 accent-primary"
          />
          <span>
            <span className="block text-sm font-semibold">{r.label}</span>
            <span className="block text-xs text-body">{r.text}</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}