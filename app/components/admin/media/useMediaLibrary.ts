"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  listMediaRefs,
  loadMedia,
  type MediaItem,
  type MediaKind,
  type MediaRef,
} from "../../../lib/admin/media";

const PAGE = 24;

/** Loads the library 24 files at a time. Pass a kind to see only pictures or only videos. */
export function useMediaLibrary(kind?: MediaKind) {
  const run = useRef(0);
  const [refs, setRefs] = useState<MediaRef[] | null>(null);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [cursor, setCursor] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const loadPage = useCallback(async (all: MediaRef[], from: number, id: number) => {
    setBusy(true);
    const results = await Promise.allSettled(all.slice(from, from + PAGE).map(loadMedia));
    if (run.current !== id) return;
    const got = results.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
    setItems((prev) => (from === 0 ? got : [...prev, ...got]));
    setCursor(from + PAGE);
    setBusy(false);
  }, []);

  const reload = useCallback(async () => {
    const id = ++run.current;
    setError("");
    setRefs(null);
    setItems([]);
    setCursor(0);
    try {
      const all = await listMediaRefs(kind);
      if (run.current !== id) return;
      setRefs(all);
      await loadPage(all, 0, id);
    } catch {
      if (run.current !== id) return;
      setError("Could not load the library.");
      setRefs([]);
    }
  }, [kind, loadPage]);

  useEffect(() => {
    reload();
  }, [reload]);

  const loadMore = useCallback(() => {
    if (refs && !busy) loadPage(refs, cursor, run.current);
  }, [refs, busy, cursor, loadPage]);

  return { items, refs, busy, error, hasMore: !!refs && cursor < refs.length, loadMore, reload };
}