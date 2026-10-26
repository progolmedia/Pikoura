import type { OfferDoc } from "../types";

export type PageKind = "home" | "category" | "article" | "other";
export type OfferState = "live" | "scheduled" | "ended" | "off";

export function pageInfo(pathname: string, categorySlugs: string[]) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return { kind: "home" as PageKind, category: undefined };

  const first = parts[0];
  // /about, /privacy and similar are never category or article pages
  if (!categorySlugs.includes(first)) return { kind: "other" as PageKind, category: undefined };

  return {
    kind: (parts.length === 1 ? "category" : "article") as PageKind,
    category: first,
  };
}

export function offerState(o: OfferDoc, now = Date.now()): OfferState {
  if (!o.enabled) return "off";
  if (o.startsAt && o.startsAt > now) return "scheduled";
  if (o.endsAt && o.endsAt < now) return "ended";
  return "live";
}

/** The one offer that should show on this page, or null. */
export function pickOffer(
  offers: OfferDoc[],
  pathname: string,
  categorySlugs: string[],
  now = Date.now(),
): OfferDoc | null {
  const { kind, category } = pageInfo(pathname, categorySlugs);
  if (kind === "other") return null;

  return (
    offers
      .filter((o) => offerState(o, now) === "live")
      .filter((o) =>
        kind === "home"
          ? o.showOn.homepage
          : kind === "category"
            ? o.showOn.categoryPages
            : o.showOn.articlePages,
      )
      .filter(
        (o) =>
          kind === "home" ||
          o.categorySlugs.length === 0 ||
          (category !== undefined && o.categorySlugs.includes(category)),
      )
      .sort((a, b) => a.priority - b.priority)[0] ?? null
  );
}

const keyOf = (o: OfferDoc) => `pikoura-offer-${o.id}`;
const WINDOW = { day: 24 * 60 * 60 * 1000, week: 7 * 24 * 60 * 60 * 1000 };

export function wasDismissed(o: OfferDoc, now = Date.now()) {
  try {
    if (o.frequency === "session") return sessionStorage.getItem(keyOf(o)) !== null;
    const at = Number(localStorage.getItem(keyOf(o)));
    return at > 0 && now - at < WINDOW[o.frequency];
  } catch {
    return false;
  }
}

export function markDismissed(o: OfferDoc, now = Date.now()) {
  try {
    if (o.frequency === "session") sessionStorage.setItem(keyOf(o), "1");
    else localStorage.setItem(keyOf(o), String(now));
  } catch {
    // private mode or blocked storage: the popup may show again, which is fine
  }
}