"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { callApi } from "../../../lib/admin/usersApi";
import type { Role, UserProfile } from "../../../lib/types";
import Field, { inputClass } from "../ui/field";
import Modal from "../ui/modal";
import Toggle from "../ui/toggle";
import RolePicker from "./rolePicker";

interface Props {
  user: UserProfile;
  isSelf: boolean;
  onClose: () => void;
  onDone: () => void;
}

export default function EditUserDialog({ user, isSelf, onClose, onDone }: Props) {
  const [name, setName] = useState(user.name);
  const [role, setRole] = useState<Role>(user.role);
  const [active, setActive] = useState(user.active);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const body: { name?: string; role?: Role; active?: boolean } = {};
    if (name.trim() && name.trim() !== user.name) body.name = name.trim();
    if (role !== user.role) body.role = role;
    if (active !== user.active) body.active = active;
    if (Object.keys(body).length === 0) return onClose();

    setBusy(true);
    try {
      await callApi(`/api/admin/users/${user.uid}`, "PATCH", body);
      onDone();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <Modal title={`Edit ${user.name}`} onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-4">
        {error && (
          <p role="alert" className="border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
            {error}
          </p>
        )}
        <p className="text-xs text-subtle">{user.email}</p>
        <Field label="Name" htmlFor="e-name">
          <input id="e-name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        </Field>
        <div>
          <p className="mb-2 text-xs font-semibold tracking-wide uppercase">Role</p>
          <RolePicker value={role} onChange={setRole} disabled={isSelf} />
        </div>
        <div>
          <Toggle checked={active} onChange={setActive} label="Account is active" />
          <p className="mt-1.5 text-xs text-subtle">
            {isSelf
              ? "You can't change your own role or deactivate yourself."
              : "Deactivated people can't sign in or change anything."}
          </p>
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
            Save
          </button>
        </div>
      </form>
    </Modal>
  );
}