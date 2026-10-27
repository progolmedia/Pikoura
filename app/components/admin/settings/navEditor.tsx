"use client";

import type { NavLink } from "../../../lib/types";
import { inputClass } from "../ui/field";
import ListEditor from "../ui/listEditor";
import LinkListEditor from "./linkListEditor";

interface Props {
  items: NavLink[];
  onChange: (items: NavLink[]) => void;
}

export default function NavEditor({ items, onChange }: Props) {
  return (
    <ListEditor<NavLink>
      items={items}
      onChange={onChange}
      blank={() => ({ label: "", href: "" })}
      addLabel="Add menu item"
      render={(item, set) => {
        const dropdown = item.children !== undefined;
        return (
          <>
            <div className="grid gap-3 sm:grid-cols-[1fr_11rem]">
              <input
                placeholder="Menu label"
                value={item.label}
                onChange={(e) => set({ ...item, label: e.target.value })}
                className={inputClass}
              />
              <select
                aria-label="Menu item type"
                value={dropdown ? "dropdown" : "link"}
                onChange={(e) =>
                  set(
                    e.target.value === "dropdown"
                      ? { label: item.label, children: [] }
                      : { label: item.label, href: "" },
                  )
                }
                className={inputClass}
              >
                <option value="link">Single link</option>
                <option value="dropdown">Dropdown</option>
              </select>
            </div>

            {dropdown ? (
              <LinkListEditor
                items={item.children ?? []}
                onChange={(children) => set({ ...item, children })}
                addLabel="Add dropdown link"
              />
            ) : (
              <input
                placeholder="Link, e.g. /health"
                value={item.href ?? ""}
                onChange={(e) => set({ ...item, href: e.target.value })}
                className={inputClass}
              />
            )}
          </>
        );
      }}
    />
  );
}