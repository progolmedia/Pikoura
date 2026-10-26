"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Copy, Plus, Trash2 } from "lucide-react";
import {
  deleteOffer,
  duplicateOffer,
  listOffers,
  setOfferEnabled,
} from "../../../lib/admin/offers";
import { offerState, type OfferState } from "../../../lib/offers/match";
import type { OfferDoc } from "../../../lib/types";
import ConfirmDialog from "../ui/confirmDialog";
import PageHeader from "../ui/pageHeader";
import Toggle from "../ui/toggle";
import { useToast } from "../ui/toast";

const STATE_STYLE: Record<OfferState, string> = {
  live: "border-sage-line bg-sage text-primary",
  scheduled: "border-accent-blue bg-surface text-accent-blue",
  ended: "border-accent-rose bg-surface text-accent-rose",
  off: "border-line bg-panel text-subtle",
};

const STATE_LABEL: Record<OfferState, string> = {
  live: "Live",
  scheduled: "Scheduled",
  ended: "Ended",
  off: "Off",
};

function whereText(o: OfferDoc) {
  const places = [
    o.showOn.categoryPages && "Category pages",
    o.showOn.articlePages && "Articles",
    o.showOn.homepage && "Homepage",
  ].filter(Boolean) as string[];
  const cats = o.categorySlugs.length ? o.categorySlugs.join(", ") : "all categories";
  return `${places.join(" + ") || "Nowhere"} · ${cats}`;
}

export default function OffersList() {
  const router = useRouter();
  const toast = useToast();
  const [items, setItems] = useState<OfferDoc[] | null>(null);
  const [error, setError] = useState("");
  const [target, setTarget] = useState<OfferDoc | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    listOffers().then(setItems).catch(() => setError("Could not load offers."));
  }, []);

  async function onToggle(o: OfferDoc, enabled: boolean) {
    setItems((prev) => (prev ?? []).map((x) => (x.id === o.id ? { ...x, enabled } : x)));
    try {
      await setOfferEnabled(o.id, enabled);
    } catch {
      setItems((prev) => (prev ?? []).map((x) => (x.id === o.id ? { ...x, enabled: o.enabled } : x)));
      toast("Could not change that offer.", "error");
    }
  }

  async function onDuplicate(o: OfferDoc) {
    try {
      const id = await duplicateOffer(o);
      toast("Copy created. It starts switched off.");
      router.push(`/admin/offers/${id}`);
    } catch {
      toast("Could not duplicate that offer.", "error");
    }
  }

  async function onDelete() {
    if (!target) return;
    setBusy(true);
    try {
      await deleteOffer(target.id);
      setItems((prev) => (prev ?? []).filter((x) => x.id !== target.id));
      toast("Offer deleted.");
      setTarget(null);
    } catch {
      toast("Could not delete that offer.", "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="Offer popups"
        description="Popups that appear while visitors read category pages and articles. Never on the homepage unless you choose."
        actions={
          <Link
            href="/admin/offers/new"
            className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs font-semibold tracking-widest text-cream uppercase"
          >
            <Plus className="size-4" /> New offer
          </Link>
        }
      />

      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}

      {items === null ? (
        <p className="py-8 text-sm text-subtle">Loading…</p>
      ) : items.length === 0 ? (
        <p className="py-8 text-sm text-subtle">
          No offers yet. Create one to start showing a popup on category and article pages.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead>
              <tr className="text-[11px] tracking-widest text-subtle uppercase">
                <th className="py-3 pr-4 font-medium">Priority</th>
                <th className="px-4 py-3 font-medium">Offer</th>
                <th className="px-4 py-4 text-body">Where</th>
                <th className="px-4 py-3 font-medium">State</th>
                <th className="px-4 py-3 font-medium">On / off</th>
                <th className="py-3 pl-4" />
              </tr>
            </thead>
            <tbody>
              {items.map((o) => {
                const state = offerState(o);
                return (
                  <tr key={o.id} className="border-t border-line">
                    <td className="py-4 pr-4 text-subtle">{o.priority}</td>
                    <td className="px-4 py-4">
                      <Link href={`/admin/offers/${o.id}`} className="font-medium hover:underline">
                        {o.name}
                      </Link>
                      <span className="mt-0.5 block text-xs text-subtle">{o.title}</span>
                    </td>
                    <td className="px-4 py-4 text-body capitalize-first">{whereText(o)}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-block border px-2 py-0.5 text-[10px] font-semibold tracking-widest uppercase ${STATE_STYLE[state]}`}
                      >
                        {STATE_LABEL[state]}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <Toggle
                        checked={o.enabled}
                        onChange={(v) => onToggle(o, v)}
                        label={o.enabled ? "On" : "Off"}
                      />
                    </td>
                    <td className="py-4 pl-4">
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          aria-label={`Duplicate ${o.name}`}
                          onClick={() => onDuplicate(o)}
                          className="grid size-8 place-items-center hover:bg-ink/5"
                        >
                          <Copy className="size-4" strokeWidth={1.5} />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${o.name}`}
                          onClick={() => setTarget(o)}
                          className="grid size-8 place-items-center text-accent-rose hover:bg-ink/5"
                        >
                          <Trash2 className="size-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={target !== null}
        title={`Delete “${target?.name ?? ""}”?`}
        message="Visitors will stop seeing this popup. This can't be undone."
        busy={busy}
        onConfirm={onDelete}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}