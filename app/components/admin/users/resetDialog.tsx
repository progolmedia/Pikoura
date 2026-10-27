"use client";

import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { Loader2 } from "lucide-react";
import { callApi } from "../../../lib/admin/usersApi";
import { auth } from "../../../lib/firebase";
import type { UserProfile } from "../../../lib/types";
import Modal from "../ui/modal";
import LinkBox from "./linkBox";

export default function ResetDialog({ user, onClose }: { user: UserProfile; onClose: () => void }) {
  const [busy, setBusy] = useState<"" | "email" | "link">("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [link, setLink] = useState("");

  async function sendEmail() {
    setBusy("email");
    setError("");
    setMessage("");
    try {
      await sendPasswordResetEmail(auth, user.email);
      setMessage(`A reset email is on its way to ${user.email}. Ask them to check spam too.`);
    } catch {
      setError("Could not send the email. Try the link option instead.");
    } finally {
      setBusy("");
    }
  }

  async function getLink() {
    setBusy("link");
    setError("");
    setLink("");
    try {
      const res = await callApi<{ link: string }>(`/api/admin/users/${user.uid}/reset`, "POST");
      setLink(res.link);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy("");
    }
  }

  const btn =
    "inline-flex items-center gap-2 border border-ink px-4 py-2.5 text-[11px] font-semibold tracking-widest uppercase disabled:opacity-60";

  return (
    <Modal title={`Reset password for ${user.name}`} onClose={onClose}>
      <div className="space-y-4 text-sm text-body">
        <p>Choose how to give {user.email} a way to set a new password.</p>

        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={sendEmail} disabled={busy !== ""} className={btn}>
            {busy === "email" && <Loader2 className="size-4 animate-spin" />}
            Email them a link
          </button>
          <button type="button" onClick={getLink} disabled={busy !== ""} className={btn}>
            {busy === "link" && <Loader2 className="size-4 animate-spin" />}
            Show me the link
          </button>
        </div>

        {message && <p className="border-l-2 border-primary bg-sage px-3 py-2 text-sage-text">{message}</p>}
        {error && (
          <p role="alert" className="border-l-2 border-accent-rose bg-panel px-3 py-2">
            {error}
          </p>
        )}
        {link && (
          <>
            <LinkBox link={link} />
            <p className="text-xs text-subtle">The link expires after about an hour.</p>
          </>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold tracking-widest uppercase"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}