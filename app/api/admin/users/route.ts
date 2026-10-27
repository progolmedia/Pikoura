import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "../../../lib/firebaseAdmin";
import { ApiError, handle, requireAdmin } from "../../../lib/server/api";

export const runtime = "nodejs";

const ROLES = ["admin", "editor", "author"];
const EMAIL = /^[^@\s/]+@[^@\s/]+\.[^@\s/]+$/;

async function findUser(email: string) {
  try {
    return await adminAuth().getUserByEmail(email);
  } catch (error) {
    if ((error as { code?: string }).code === "auth/user-not-found") return null;
    throw error;
  }
}

export const POST = handle(async (request) => {
  await requireAdmin(request);

  const body = (await request.json().catch(() => null)) as {
    email?: unknown;
    name?: unknown;
    role?: unknown;
  } | null;

  const email = String(body?.email ?? "").trim().toLowerCase();
  const name = String(body?.name ?? "").trim();
  const role = String(body?.role ?? "");

  if (!EMAIL.test(email)) throw new ApiError(400, "Enter a valid email address.");
  if (!name) throw new ApiError(400, "Enter the person's name.");
  if (!ROLES.includes(role)) throw new ApiError(400, "Choose a role.");

  const auth = adminAuth();
  let record = await findUser(email);

  if (record) {
    const existing = await adminDb().doc(`users/${record.uid}`).get();
    if (existing.exists) throw new ApiError(409, "That person is already on the team.");
    if (record.disabled) record = await auth.updateUser(record.uid, { disabled: false });
  } else {
    // A random password nobody sees. The person sets their own through the link.
    record = await auth.createUser({
      email,
      displayName: name,
      password: randomBytes(24).toString("base64url"),
    });
  }

  await adminDb().doc(`users/${record.uid}`).set({
    uid: record.uid,
    email,
    name,
    role,
    active: true,
    createdAt: Date.now(),
  });

  let link: string | null = null;
  try {
    link = await auth.generatePasswordResetLink(email);
  } catch {
    // the email we send from the browser is enough
  }

  return NextResponse.json({ uid: record.uid, email, link });
});