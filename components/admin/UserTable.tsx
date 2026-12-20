"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, ShieldCheck, UserRound } from "lucide-react";
import DeleteButton from "@/components/DeleteButton";
import { Avatar } from "@/components/ui";
import type { User } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export default function UserTable({
  users,
  currentUsername,
}: {
  users: User[];
  currentUsername: string;
}) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function toggleRole(user: User) {
    setBusyId(user.id);
    setError("");
    try {
      const response = await fetch(`/api/admin/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: user.role === "admin" ? "member" : "admin" }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error ?? "Could not change this role.");
        return;
      }
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <>
      {error && <p className="mb-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr><th>User</th><th>Joined</th><th>Role</th><th className="text-right">Actions</th></tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const isSelf = user.username === currentUsername;
              return (
                <tr key={user.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <Avatar name={user.username} size="sm" />
                      <div>
                        <p className="font-medium text-slate-800">{user.username}</p>
                        <p className="text-xs text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap text-xs text-slate-500">{formatDate(user.created_at)}</td>
                  <td><span className={user.role === "admin" ? "badge-brand capitalize" : "badge-slate capitalize"}>{user.role}</span></td>
                  <td>
                    <div className="flex items-center justify-end gap-1">
                      <button
                        className="btn-ghost text-slate-600 hover:bg-brand-50 hover:text-brand-700"
                        onClick={() => toggleRole(user)}
                        disabled={isSelf || busyId === user.id}
                        title={isSelf ? "You can't change your own role" : "Toggle role"}
                      >
                        {busyId === user.id ? <Loader2 className="h-4 w-4 animate-spin" /> : user.role === "admin" ? <UserRound className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                        <span className="hidden sm:inline">{user.role === "admin" ? "Make member" : "Make admin"}</span>
                      </button>
                      {!isSelf && <DeleteButton endpoint={`/api/admin/users/${user.id}`} confirmMessage={`Delete ${user.username} and their activity?`} />}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
