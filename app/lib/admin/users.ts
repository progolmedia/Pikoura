import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { COL } from "../firestore/paths";
import type { UserProfile } from "../types";

export async function listUsers(): Promise<UserProfile[]> {
  const snap = await getDocs(collection(db, COL.users));
  return snap.docs
    .map((d) => d.data() as UserProfile)
    .sort((a, b) => a.name.localeCompare(b.name));
}