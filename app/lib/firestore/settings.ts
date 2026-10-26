import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { COL, SETTINGS } from "./paths";
import type { HomepageConfig, SiteOffer, SiteSettings } from "../types";

export async function getSetting<T>(id: string): Promise<T | null> {
  try {
    const snap = await getDoc(doc(db, COL.settings, id));
    return snap.exists() ? (snap.data() as T) : null;
  } catch {
    return null;
  }
}

export const getSiteSettings = () => getSetting<SiteSettings>(SETTINGS.site);
export const getSiteOffer = () => getSetting<SiteOffer>(SETTINGS.offer);
export const getHomepageConfig = () => getSetting<HomepageConfig>(SETTINGS.homepage);