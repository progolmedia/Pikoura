"use client";

import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { Loader2 } from "lucide-react";
import { callApi } from "../../../lib/admin/usersApi";
import { auth } from "../../../lib/firebase";
import type { Role } from "../../../lib/types";
import Field, { inputClass } from "../ui/field";
import Modal from "../ui/modal";
import LinkBox from "./linkBox";
import RolePicker from "./rolePicker";

interface Props {
  onClose: () => void;
  onDone: () => void;
}

interface Result {
  email: string;
  link: string | null;
  emailed: boolean;
}

export default function AddUserDialog({ onClose, onDone }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("editor");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await callApi<{ email: string; link: string | null }>(
        "/api/admin/users",
        "POST",
        { name, email, role },
      );
      let emailed = true;
      try {
        await sendPasswordResetEmail(auth, res.email);
      } catch {
        emailed = false;
      }
      setResult({ email: res.email, link: res.link, emailed });
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  if (result) {
    return (
      <Modal title="Team member added" onClose={onClose}>
        <div className="space-y-4 text-sm text-body">
          <p>
            {result.emailed
              ? `We emailed ${result.email} a link to choose a password. It can take a few minutes and may land in spam.`
              : `The account for ${result.email} is ready, but the email could not be sent.`}
          </p>
          {result.link && (
            <>
              <p>Or send them this link yourself. It expires after about an hour.</p>
              <LinkBox link={result.link} />
            </>
          )}
          <p className="text-xs text-subtle">
            If the link expires, use “Reset password” next to their name, or they can press
            “Forgot password?” on the sign-in page.
          </p>
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="bg-ink px-5 py-2.5 text-xs font-semibold tracking-widest text-cream uppercase"
            >
              Done
            </button>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title="Add a team member" onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-4">
        {error && (
          <p role="alert" className="border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
            {error}
          </p>
        )}
        <Field label="Name" htmlFor="u-name">
          <input id="u-name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Email" htmlFor="u-email">
          <input
            id="u-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </Field>
        <div>
          <p className="mb-2 text-xs font-semibold tracking-wide uppercase">Role</p>
          <RolePicker value={role} onChange={setRole} />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold tracking-widest uppercase"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-xs font-semibold tracking-widest text-cream uppercase disabled:opacity-60"
          >
            {busy && <Loader2 className="size-4 animate-spin" />}
            Add person
          </button>
        </div>
      </form>
    </Modal>
  );
}