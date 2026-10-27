"use client";

import type { NavItem } from "../../../lib/types";
import { inputClass } from "../ui/field";
import ListEditor from "../ui/listEditor";

interface Props {
  items: NavItem[];
  onChange: (items: NavItem[]) => void;
  addLabel: string;
}

export default function LinkListEditor({ items, onChange, addLabel }: Props) {
  return (
    <ListEditor<NavItem>
      items={items}
      onChange={onChange}
      blank={() => ({ label: "", href: "" })}
      addLabel={addLabel}
      render={(link, set) => (
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            placeholder="Label"
            value={link.label}
            onChange={(e) => set({ ...link, label: e.target.value })}
            className={inputClass}
          />
          <input
            placeholder="Link, e.g. /about"
            value={link.href}
            onChange={(e) => set({ ...link, href: e.target.value })}
            className={inputClass}
          />
        </div>
      )}
    />
  );
}