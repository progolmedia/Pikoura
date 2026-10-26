import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "./paths";
import type { OfferDoc } from "../types";

/** Offers switched on in the admin. Date and page rules are checked in the browser. */
export async function getActiveOffers(): Promise<OfferDoc[]> {
  try {
    const snap = await getDocs(
      query(collection(db, COL.offers), where("enabled", "==", true)),
    );
    return snap.docs
      .map((d) => d.data() as OfferDoc)
      .sort((a, b) => a.priority - b.priority);
  } catch {
    return [];
  }
}