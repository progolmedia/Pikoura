import { useMemo, useSyncExternalStore } from "react";

const KEY = "pikoura-saved";
const EVENT = "pikoura-saved-change";

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function parse(raw: string): string[] {
  try {
    const list: unknown = JSON.parse(raw);
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Saves the review, or removes it if it was already saved. */
export function toggleSaved(slug: string) {
  const list = parse(read());
  const next = list.includes(slug) ? list.filter((s) => s !== slug) : [slug, ...list];
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage is blocked (some private modes), so there is nowhere to save
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useSavedSlugs(): string[] {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  return useMemo(() => parse(raw), [raw]);
}

export function useIsSaved(slug: string) {
  return useSyncExternalStore(subscribe, () => parse(read()).includes(slug), () => false);
}