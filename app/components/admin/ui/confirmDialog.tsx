"use client";

import { Loader2 } from "lucide-react";

interface Props {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Delete",
  busy,
  onConfirm,
  onCancel,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[85] grid place-items-center bg-ink/50 px-4">
      <div role="alertdialog" aria-modal="true" className="w-full max-w-sm bg-surface p-6 shadow-xl">
        <h2 className="font-serif text-2xl">{title}</h2>
        <p className="mt-2 text-sm text-body">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="px-4 py-2.5 text-xs font-semibold tracking-widest uppercase"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="inline-flex items-center gap-2 bg-accent-rose px-5 py-2.5 text-xs font-semibold tracking-widest text-white uppercase disabled:opacity-60"
          >
            {busy && <Loader2 className="size-4 animate-spin" />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}