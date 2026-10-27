import { doc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

const EMAIL = /^[^@\s/]+@[^@\s/]+\.[^@\s/]+$/;

export type SubscribeResult = "ok" | "invalid";

export async function subscribe(rawEmail: string, source = "homepage"): Promise<SubscribeResult> {
  const email = rawEmail.trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return "invalid";

  try {
    await setDoc(doc(db, "subscribers", email), { email, createdAt: Date.now(), source });
  } catch (error) {
    // The security rules refuse a repeat sign-up (the entry already exists).
    // That is fine for the visitor, and it doesn't reveal who is on the list.
    if ((error as { code?: string }).code !== "permission-denied") throw error;
  }
  return "ok";
}