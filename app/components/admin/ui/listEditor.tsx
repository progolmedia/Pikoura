"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";

interface Props<T> {
  items: T[];
  onChange: (items: T[]) => void;
  blank: () => T;
  addLabel: string;
  render: (item: T, set: (next: T) => void, index: number) => React.ReactNode;
}

export default function ListEditor<T>({ items, onChange, blank, addLabel, render }: Props<T>) {
  const set = (i: number, next: T) => onChange(items.map((it, idx) => (idx === i ? next : it)));

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const copy = [...items];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    onChange(copy);
  };

  const btn = "grid size-8 place-items-center border border-line hover:bg-ink/5 disabled:opacity-30";

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="flex gap-3 border border-line bg-surface p-4">
          <div className="min-w-0 flex-1 space-y-3">{render(item, (next) => set(i, next), i)}</div>
          <div className="flex shrink-0 flex-col gap-1">
            <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)} className={btn}>
              <ArrowUp className="size-4" />
            </button>
            <button type="button" aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)} className={btn}>
              <ArrowDown className="size-4" />
            </button>
            <button type="button" aria-label="Remove" onClick={() => onChange(items.filter((_, idx) => idx !== i))} className={`${btn} text-accent-rose`}>
              <Trash2 className="size-4" />
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => onChange([...items, blank()])}
        className="inline-flex items-center gap-2 border border-ink px-4 py-2.5 text-[11px] font-semibold tracking-widest uppercase"
      >
        <Plus className="size-4" /> {addLabel}
      </button>
    </div>
  );
}