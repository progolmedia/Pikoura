"use client";

import { Loader2 } from "lucide-react";
import type { MediaKind } from "../../../lib/admin/media";
import Modal from "../ui/modal";
import MediaTile from "./mediaTile";
import { useMediaLibrary } from "./useMediaLibrary";

interface Props {
  kind: MediaKind;
  onPick: (url: string) => void;
  onClose: () => void;
}

export default function MediaPicker({ kind, onPick, onClose }: Props) {
  const lib = useMediaLibrary(kind);

  return (
    <Modal title={kind === "image" ? "Choose a picture" : "Choose a video"} onClose={onClose} wide>
      {lib.error && (
        <p role="alert" className="border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {lib.error}
        </p>
      )}

      {lib.refs === null ? (
        <p className="text-sm text-subtle">Loading…</p>
      ) : lib.refs.length === 0 ? (
        <p className="text-sm text-subtle">
          Nothing uploaded yet. Close this and use Upload, or add files on the Media page.
        </p>
      ) : (
        <div className="max-h-[60vh] overflow-y-auto pr-1">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {lib.items.map((item) => (
              <MediaTile key={item.path} item={item} onSelect={(picked) => onPick(picked.url)} />
            ))}
          </ul>
          {lib.hasMore && (
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={lib.loadMore}
                disabled={lib.busy}
                className="inline-flex items-center gap-2 border border-ink px-5 py-2.5 text-[11px] font-semibold tracking-widest uppercase disabled:opacity-60"
              >
                {lib.busy && <Loader2 className="size-4 animate-spin" />}
                Load more
              </button>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}