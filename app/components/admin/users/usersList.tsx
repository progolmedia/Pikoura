"use client";

import { useCallback, useEffect, useState } from "react";
import { KeyRound, Pencil, Plus, Trash2 } from "lucide-react";
import { listUsers } from "../../../lib/admin/users";
import { callApi } from "../../../lib/admin/usersApi";
import { useAuth } from "../../../lib/auth/authProvider";
import type { Role, UserProfile } from "../../../lib/types";
import ConfirmDialog from "../ui/confirmDialog";
import PageHeader from "../ui/pageHeader";
import { useToast } from "../ui/toast";
import AddUserDialog from "./addUserDialog";
import EditUserDialog from "./editUserDialog";
import ResetDialog from "./resetDialog";

const ROLE_LABEL: Record<Role, string> = {
  admin: "Administrator",
  editor: "Editor",
  author: "Author",
};

const ROLE_STYLE: Record<Role, string> = {
  admin: "border-primary bg-sage text-primary",
  editor: "border-accent-blue bg-surface text-accent-blue",
  author: "border-line bg-panel text-subtle",
};

const fmt = (ms: number) =>
  ms
    ? new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : "–";

export default function UsersList() {
  const { user } = useAuth();
  const toast = useToast();

  const [items, setItems] = useState<UserProfile[] | null>(null);
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<UserProfile | null>(null);
  const [resetting, setResetting] = useState<UserProfile | null>(null);
  const [removing, setRemoving] = useState<UserProfile | null>(null);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(() => {
    listUsers().then(setItems).catch(() => setError("Could not load the team."));
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function onRemove() {
    if (!removing) return;
    setBusy(true);
    try {
      await callApi(`/api/admin/users/${removing.uid}`, "DELETE");
      toast("Team member removed.");
      refresh();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Could not remove that person.", "error");
    } finally {
      setBusy(false);
      setRemoving(null);
    }
  }

  const iconBtn = "grid size-8 place-items-center hover:bg-ink/5";

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Team"
        description="The people who can sign in to this admin panel, and what each of them is allowed to do."
        actions={
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-xs font-semibold tracking-widest text-cream uppercase"
          >
            <Plus className="size-4" /> Add team member
          </button>
        }
      />

      {error && (
        <p role="alert" className="mt-6 border-l-2 border-accent-rose bg-panel px-3 py-2 text-sm">
          {error}
        </p>
      )}

      {items === null ? (
        <p className="py-8 text-sm text-subtle">Loading…</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="text-[11px] tracking-widest text-subtle uppercase">
                <th className="py-3 pr-4 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Added</th>
                <th className="py-3 pl-4" />
              </tr>
            </thead>
            <tbody>
              {items.map((p) => {
                const isSelf = p.uid === user?.uid;
                return (
                  <tr key={p.uid} className="border-t border-line">
                    <td className="py-4 pr-4">
                      <span className="font-medium">{p.name}</span>
                      {isSelf && (
                        <span className="ml-2 text-[10px] tracking-widest text-primary uppercase">You</span>
                      )}
                      <span className="block text-xs text-subtle">{p.email}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-block border px-2 py-0.5 text-[10px] font-semibold tracking-widest uppercase ${ROLE_STYLE[p.role]}`}
                      >
                        {ROLE_LABEL[p.role]}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-block border px-2 py-0.5 text-[10px] font-semibold tracking-widest uppercase ${
                          p.active
                            ? "border-sage-line bg-sage text-primary"
                            : "border-accent-rose bg-surface text-accent-rose"
                        }`}
                      >
                        {p.active ? "Active" : "Deactivated"}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-subtle">{fmt(p.createdAt)}</td>
                    <td className="py-4 pl-4">
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          aria-label={`Edit ${p.name}`}
                          onClick={() => setEditing(p)}
                          className={iconBtn}
                        >
                          <Pencil className="size-4" strokeWidth={1.5} />
                        </button>
                        <button
                          type="button"
                          aria-label={`Reset password for ${p.name}`}
                          onClick={() => setResetting(p)}
                          className={iconBtn}
                        >
                          <KeyRound className="size-4" strokeWidth={1.5} />
                        </button>
                        {!isSelf && (
                          <button
                            type="button"
                            aria-label={`Remove ${p.name}`}
                            onClick={() => setRemoving(p)}
                            className={`${iconBtn} text-accent-rose`}
                          >
                            <Trash2 className="size-4" strokeWidth={1.5} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {adding && <AddUserDialog onClose={() => setAdding(false)} onDone={refresh} />}
      {editing && (
        <EditUserDialog
          user={editing}
          isSelf={editing.uid === user?.uid}
          onClose={() => setEditing(null)}
          onDone={refresh}
        />
      )}
      {resetting && <ResetDialog user={resetting} onClose={() => setResetting(null)} />}

      <ConfirmDialog
        open={removing !== null}
        title={`Remove ${removing?.name ?? ""}?`}
        message="They lose access immediately and their login is deleted. Articles they wrote stay on the site."
        confirmLabel="Remove"
        busy={busy}
        onConfirm={onRemove}
        onCancel={() => setRemoving(null)}
      />
    </div>
  );
}