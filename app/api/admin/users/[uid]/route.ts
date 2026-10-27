import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "../../../../lib/firebaseAdmin";
import { ApiError, handle, otherActiveAdmins, requireAdmin } from "../../../../lib/server/api";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ uid: string }> };

const ROLES = ["admin", "editor", "author"];

async function loginAction(run: () => Promise<unknown>) {
  try {
    await run();
  } catch (error) {
    // a profile can exist without a login (for example after a manual cleanup)
    if ((error as { code?: string }).code !== "auth/user-not-found") throw error;
  }
}

export const PATCH = handle<Ctx>(async (request, { params }) => {
  const { uid: adminUid } = await requireAdmin(request);
  const { uid } = await params;

  const body = (await request.json().catch(() => null)) as {
    name?: unknown;
    role?: unknown;
    active?: unknown;
  } | null;

  const ref = adminDb().doc(`users/${uid}`);
  const snap = await ref.get();
  if (!snap.exists) throw new ApiError(404, "That team member was not found.");
  const current = snap.data() as { role: string; active: boolean };

  const update: { name?: string; role?: string; active?: boolean } = {};
  if (typeof body?.name === "string" && body.name.trim()) update.name = body.name.trim();
  if (typeof body?.role === "string") {
    if (!ROLES.includes(body.role)) throw new ApiError(400, "Choose a valid role.");
    update.role = body.role;
  }
  if (typeof body?.active === "boolean") update.active = body.active;

  if (Object.keys(update).length === 0) throw new ApiError(400, "Nothing to change.");

  const nextRole = update.role ?? current.role;
  const nextActive = update.active ?? current.active;
  const losesAdmin =
    current.role === "admin" && current.active && !(nextRole === "admin" && nextActive);

  if (uid === adminUid && losesAdmin) {
    throw new ApiError(400, "You can't remove your own administrator access.");
  }
  if (losesAdmin && (await otherActiveAdmins(uid)) === 0) {
    throw new ApiError(400, "There must be at least one active administrator.");
  }

  await ref.update(update);

  if (typeof update.active === "boolean") {
    const auth = adminAuth();
    await loginAction(() => auth.updateUser(uid, { disabled: !update.active }));
    // closes sessions that are already open, within the hour
    if (!update.active) await loginAction(() => auth.revokeRefreshTokens(uid));
  }

  return NextResponse.json({ ok: true });
});

export const DELETE = handle<Ctx>(async (request, { params }) => {
  const { uid: adminUid } = await requireAdmin(request);
  const { uid } = await params;

  if (uid === adminUid) throw new ApiError(400, "You can't remove your own account.");

  const ref = adminDb().doc(`users/${uid}`);
  const snap = await ref.get();
  if (!snap.exists) throw new ApiError(404, "That team member was not found.");

  await ref.delete();
  await loginAction(() => adminAuth().deleteUser(uid));

  return NextResponse.json({ ok: true });
});