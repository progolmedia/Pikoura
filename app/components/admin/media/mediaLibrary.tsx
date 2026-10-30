"use client";

import { useRef, useState } from "react";
import { Loader2, Upload } from "lucide-react";
import {
  checkFile,
  deleteMedia,
  uploadFile,
  type MediaItem,
  type MediaKind,
} from "../../../lib/admin/media";
import ConfirmDialog from "../ui/confirmDialog";
import PageHeader from "../ui/pageHeader";
import { useToast } from "../ui/toast";
import MediaTile from "./mediaTile";
import { useMediaLibrary } from "./useMediaLibrary";

const TABS = [
  { id: "all", label: "All" },
  { id: "image", label: "Pictures" },
  { id: "video", label: "Videos" },
] as const;

export default function MediaLibrary() {
  const toast = useToast();
  const input = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState<"all" | MediaKind>("all");
  const lib = useMediaLibrary(tab === "all" ? undefined : tab);
  const [progress, setProgress] = useState("");
  const [target, setTarget] = useState<MediaItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function onFiles(list: FileList | null) {
    const files = Array.from(list ?? []);
    if (input.current) input.current.value = "";
    if (files.length === 0) return;

    let done = 0;
    const problems: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setProgress(`Uploading ${i + 1} of ${files.length}…`);

      const check = checkFile(file);
      if ("error" in check) {
        problems.push(check.error);
        continue;
      }
      try {
        await uploadFile(file, check.kind);
        done++;
      } catch {
        problems.push(`${file.name} failed to upload.`);
      }
    }

    setProgress("");
    if (done > 0) {
      toast(`${done} file${done === 1 ? "" : "s"} uploaded.`);
      lib.reload();
    }
    if (problems.length > 0) toast(problems.join(" "), "error");
  }

  async function onDelete() {
    if (!target) return;
    setDeleting(true);
    try {
      await deleteMedia(target.path);
      toast("File deleted.");
      setTarget(null);
      lib.reload();
    } catch {
      toast("Could not delete that file.", "error");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="Media"
        description="Pictures and videos uploaded to the site. Pictures up to 5 MB, MP4 or WebM videos up to 25 MB."
        actions={
          <>
            <button
              type="button"
              onClick={() => input.current?.click()}
              disabled={progress !== ""}
              className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs font-semibold tracking-widest text-cream uppercase disabled:opacity-60"
            >
              {progress ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
              {progress || "Upload files"}
            </button>
            <input
              ref={input}
              type="file"
              multiple
              accept="image/*,video/mp4,video/webm"
              hidden
              onChange={(e) => onFiles(e.target.files)}
            />
          </>
        }
      />

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <div role="group" aria-label="File type" className="inline-flex border border-line">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2.5 text-xs font-semibold tracking-widest uppercase ${
                tab === t.id ? "bg-ink text-cream" : "hover:bg-ink/5"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {lib.refs && (
          <p className="text-xs text-subtle">
            {lib.refs.length} file{lib.refs.length === 1 ? "" : "s"}
          </p>
        )}
      </div>

      {lib.error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {lib.error}
        </p>
      )}

      {lib.refs === null ? (
        <p className="py-8 text-sm text-subtle">Loading…</p>
      ) : lib.refs.length === 0 ? (
        <p className="py-8 text-sm text-subtle">Nothing here yet. Upload your first file.</p>
      ) : (
        <>
          <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {lib.items.map((item) => (
              <MediaTile key={item.path} item={item} onDelete={setTarget} />
            ))}
          </ul>
          {lib.hasMore && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={lib.loadMore}
                disabled={lib.busy}
                className="inline-flex items-center gap-2 border border-ink px-6 py-3 text-xs font-semibold tracking-widest uppercase disabled:opacity-60"
              >
                {lib.busy && <Loader2 className="size-4 animate-spin" />}
                Load more
              </button>
            </div>
          )}
        </>
      )}

      <ConfirmDialog
        open={target !== null}
        title="Delete this file?"
        message={`“${target?.name ?? ""}” will be removed. Any page that still uses it will show a gap where it was. This can't be undone.`}
        busy={deleting}
        onConfirm={onDelete}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}