import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "../../../../../lib/firebaseAdmin";
import { ApiError, handle, requireAdmin } from "../../../../../lib/server/api";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ uid: string }> };

export const POST = handle<Ctx>(async (request, { params }) => {
  await requireAdmin(request);
  const { uid } = await params;

  const snap = await adminDb().doc(`users/${uid}`).get();
  if (!snap.exists) throw new ApiError(404, "That team member was not found.");

  const link = await adminAuth().generatePasswordResetLink(String(snap.get("email")));
  return NextResponse.json({ link });
});