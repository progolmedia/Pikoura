import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "../firestore/paths";
import { clean } from "../firestore/utils";
import type { OfferDoc } from "../types";

export function blankOffer(priority: number): OfferDoc {
  return {
    id: "",
    name: "",
    enabled: true,
    priority,
    badge: "Our top pick",
    score: "",
    scoreOutOf: "10",
    title: "Before you go, here's our top pick",
    body: "",
    cta: "See the offer",
    href: "",
    dismiss: "No thanks, I'll keep reading",
    media: undefined,
    delaySeconds: 3,
    exitIntent: true,
    frequency: "session",
    showOn: { homepage: false, categoryPages: true, articlePages: true },
    categorySlugs: [],
    createdAt: 0,
    updatedAt: 0,
  };
}

export async function listOffers(): Promise<OfferDoc[]> {
  const snap = await getDocs(collection(db, COL.offers));
  return snap.docs.map((d) => d.data() as OfferDoc).sort((a, b) => a.priority - b.priority);
}

export async function getOffer(id: string): Promise<OfferDoc | null> {
  const snap = await getDoc(doc(db, COL.offers, id));
  return snap.exists() ? (snap.data() as OfferDoc) : null;
}

function normalizeLink(url: string) {
  const v = url.trim();
  return /^(https?:\/\/|\/|mailto:)/i.test(v) ? v : `https://${v}`;
}

/** Tidies the form data, writes it, and returns exactly what was saved. */
export async function saveOffer(input: OfferDoc, isNew: boolean): Promise<OfferDoc> {
  const t = Date.now();
  const id = input.id || doc(collection(db, COL.offers)).id;
  const src = input.media?.src.trim() ?? "";
  const score = input.score?.trim();

  const next: OfferDoc = {
    ...input,
    id,
    name: input.name.trim(),
    badge: input.badge?.trim() || undefined,
    score: score || undefined,
    scoreOutOf: score ? input.scoreOutOf?.trim() || undefined : undefined,
    title: input.title.trim(),
    body: input.body.trim(),
    cta: input.cta.trim(),
    href: normalizeLink(input.href),
    dismiss: input.dismiss.trim() || "No thanks",
    media:
      input.media && src
        ? {
            type: input.media.type,
            src,
            alt: input.media.type === "image" ? input.media.alt?.trim() || undefined : undefined,
          }
        : undefined,
    priority: Math.max(1, Math.round(input.priority) || 1),
    delaySeconds: Math.min(120, Math.max(0, Math.round(input.delaySeconds) || 0)),
    createdAt: isNew ? t : input.createdAt,
    updatedAt: t,
  };

  await setDoc(doc(db, COL.offers, id), clean(next));
  return next;
}

export const setOfferEnabled = (id: string, enabled: boolean) =>
  updateDoc(doc(db, COL.offers, id), { enabled, updatedAt: Date.now() });

export const deleteOffer = (id: string) => deleteDoc(doc(db, COL.offers, id));

export async function duplicateOffer(src: OfferDoc): Promise<string> {
  const id = doc(collection(db, COL.offers)).id;
  const t = Date.now();
  const copy: OfferDoc = {
    ...src,
    id,
    name: `Copy of ${src.name}`,
    enabled: false,
    priority: src.priority + 1,
    createdAt: t,
    updatedAt: t,
  };
  await setDoc(doc(db, COL.offers, id), clean(copy));
  return id;
}

/* ---------- dates: the form uses plain YYYY-MM-DD ---------- */

export function toDateInput(ms?: number) {
  if (!ms) return "";
  const d = new Date(ms);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function fromDateInput(value: string, endOfDay = false) {
  if (!value) return undefined;
  const [y, m, d] = value.split("-").map(Number);
  return endOfDay
    ? new Date(y, m - 1, d, 23, 59, 59, 999).getTime()
    : new Date(y, m - 1, d, 0, 0, 0, 0).getTime();
}