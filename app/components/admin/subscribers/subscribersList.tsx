"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, Trash2 } from "lucide-react";
import {
  deleteSubscriber,
  downloadCsv,
  listSubscribers,
  SUBSCRIBER_LIMIT,
  subscribersToCsv,
} from "../../../lib/admin/subscribers";
import type { SubscriberDoc } from "../../../lib/types";
import ConfirmDialog from "../ui/confirmDialog";
import { inputClass } from "../ui/field";
import PageHeader from "../ui/pageHeader";
import { useToast } from "../ui/toast";

const fmt = (ms: number) =>
  new Date(ms).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export default function SubscribersList() {
  const toast = useToast();
  const [items, setItems] = useState<SubscriberDoc[] | null>(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [target, setTarget] = useState<SubscriberDoc | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    listSubscribers().then(setItems).catch(() => setError("Could not load subscribers."));
  }, []);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (items ?? []).filter((s) => !q || s.email.includes(q));
  }, [items, search]);

  function onExport() {
    const day = new Date().toISOString().slice(0, 10);
    downloadCsv(`subscribers-${day}.csv`, subscribersToCsv(visible));
  }

  async function onDelete() {
    if (!target) return;
    setBusy(true);
    try {
      await deleteSubscriber(target.email);
      setItems((prev) => (prev ?? []).filter((s) => s.email !== target.email));
      toast("Subscriber removed.");
      setTarget(null);
    } catch {
      toast("Could not remove that subscriber.", "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Subscribers"
        description="People who joined the weekly briefing from the homepage."
        actions={
          <button
            type="button"
            onClick={onExport}
            disabled={visible.length === 0}
            className="inline-flex items-center gap-2 border border-ink px-5 py-3 text-xs font-semibold tracking-widest uppercase disabled:opacity-50"
          >
            <Download className="size-4" /> Export CSV ({visible.length})
          </button>
        }
      />

      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by email…"
          aria-label="Search by email"
          className={`${inputClass} sm:max-w-xs`}
        />
        {items && (
          <p className="text-xs text-subtle">
            {items.length} subscriber{items.length === 1 ? "" : "s"}
            {items.length >= SUBSCRIBER_LIMIT && ` (showing the latest ${SUBSCRIBER_LIMIT})`}
          </p>
        )}
      </div>

      {items === null ? (
        <p className="py-8 text-sm text-subtle">Loading…</p>
      ) : visible.length === 0 ? (
        <p className="py-8 text-sm text-subtle">
          {items.length === 0 ? "Nobody has subscribed yet." : "No emails match."}
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="text-[11px] tracking-widest text-subtle uppercase">
                <th className="py-3 pr-4 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Source</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="py-3 pl-4" />
              </tr>
            </thead>
            <tbody>
              {visible.map((s) => (
                <tr key={s.email} className="border-t border-line">
                  <td className="py-3 pr-4 font-medium">{s.email}</td>
                  <td className="px-4 py-3 text-body capitalize">{s.source ?? "–"}</td>
                  <td className="px-4 py-3 text-subtle">{fmt(s.createdAt)}</td>
                  <td className="py-3 pl-4 text-right">
                    <button
                      type="button"
                      aria-label={`Remove ${s.email}`}
                      onClick={() => setTarget(s)}
                      className="inline-grid size-8 place-items-center text-accent-rose hover:bg-ink/5"
                    >
                      <Trash2 className="size-4" strokeWidth={1.5} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={target !== null}
        title="Remove this subscriber?"
        message={`${target?.email ?? ""} will be removed from the list. This can't be undone.`}
        confirmLabel="Remove"
        busy={busy}
        onConfirm={onDelete}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}