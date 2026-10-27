import { collection, deleteDoc, doc, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "../firestore/paths";
import type { SubscriberDoc } from "../types";

export const SUBSCRIBER_LIMIT = 2000;

export async function listSubscribers(): Promise<SubscriberDoc[]> {
  const snap = await getDocs(
    query(collection(db, COL.subscribers), orderBy("createdAt", "desc"), limit(SUBSCRIBER_LIMIT)),
  );
  return snap.docs.map((d) => d.data() as SubscriberDoc);
}

export const deleteSubscriber = (email: string) => deleteDoc(doc(db, COL.subscribers, email));

/** Stops spreadsheet programs from running a cell that starts with = + - or @. */
const safe = (v: string) => (/^[=+\-@\t\r]/.test(v) ? `'${v}` : v);
const cell = (v: string) => `"${safe(v).replace(/"/g, '""')}"`;

export function subscribersToCsv(rows: SubscriberDoc[]) {
  const lines = [
    "Email,Joined,Source",
    ...rows.map((r) =>
      [cell(r.email), cell(new Date(r.createdAt).toISOString()), cell(r.source ?? "")].join(","),
    ),
  ];
  return lines.join("\r\n");
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}