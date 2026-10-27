import "server-only";
import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "../firebaseAdmin";

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type Handler<C> = (request: Request, context: C) => Promise<Response>;

/** Turns thrown errors into clean JSON responses. */
export function handle<C = unknown>(fn: Handler<C>) {
  return async (request: Request, context: C): Promise<Response> => {
    try {
      return await fn(request, context);
    } catch (error) {
      if (error instanceof ApiError) {
        return NextResponse.json({ error: error.message }, { status: error.status });
      }
      console.error("[admin api]", error);
      const message =
        error instanceof Error && error.message.includes("FIREBASE_SERVICE_ACCOUNT")
          ? "User management isn't set up on the server yet. Add FIREBASE_SERVICE_ACCOUNT_BASE64 to your environment and restart."
          : "Something went wrong on the server.";
      return NextResponse.json({ error: message }, { status: 500 });
    }
  };
}

/** The caller must send their sign-in token, and must be an active admin. */
export async function requireAdmin(request: Request) {
  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) throw new ApiError(401, "You are signed out. Sign in again.");

  let uid: string;
  try {
    uid = (await adminAuth().verifyIdToken(token, true)).uid;
  } catch {
    throw new ApiError(401, "Your session expired. Sign in again.");
  }

  const profile = await adminDb().doc(`users/${uid}`).get();
  if (!profile.exists || profile.get("role") !== "admin" || profile.get("active") !== true) {
    throw new ApiError(403, "Only administrators can do this.");
  }
  return { uid };
}

export async function otherActiveAdmins(excludeUid: string) {
  const snap = await adminDb()
    .collection("users")
    .where("role", "==", "admin")
    .where("active", "==", true)
    .get();
  return snap.docs.filter((d) => d.id !== excludeUid).length;
}