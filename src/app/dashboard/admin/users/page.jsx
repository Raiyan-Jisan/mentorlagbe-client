"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiSearch } from "react-icons/fi";
import { apiRequest } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatDate } from "@/lib/format";
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import Avatar from "@/app/components/Avatar";
import ConfirmModal from "@/app/dashboard/components/ConfirmModal";
import Pagination from "@/app/dashboard/components/Pagination";

const ROLES = ["student", "tutor", "admin"];

export default function AdminUsersPage() {
  const { data: session } = authClient.useSession();
  const myId = session?.user?.id;

  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [pendingChange, setPendingChange] = useState(null);
  const [saving, setSaving] = useState(false);

  const debouncedSearch = useDebouncedValue(search);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({ page: String(page), limit: "10" });
    if (debouncedSearch.trim()) params.set("search", debouncedSearch.trim());
    if (roleFilter !== "all") params.set("role", roleFilter);

    setLoading(true);
    apiRequest(`/api/admin/users?${params.toString()}`)
      .then((res) => {
        if (!active) return;
        setUsers(res?.users || []);
        setPagination(res?.pagination || null);
      })
      .catch((err) => {
        if (active) toast.error(err?.message || "Could not load users.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page, roleFilter, debouncedSearch]);

  const confirmRoleChange = async () => {
    if (!pendingChange) return;
    setSaving(true);
    try {
      const res = await apiRequest(
        `/api/admin/users/${pendingChange.user._id}/role`,
        { method: "PATCH", body: { role: pendingChange.role } },
      );
      setUsers((prev) =>
        prev.map((u) => (u._id === res.user._id ? { ...u, ...res.user } : u)),
      );
      toast.success(res?.message || "Role updated.");
      setPendingChange(null);
    } catch (err) {
      toast.error(err?.message || "Could not change the role.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
          Manage Users
        </h1>
        <p className="mt-1 text-sm text-base-content/70">
          Search accounts and change roles. You cannot change your own role.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="input w-full sm:max-w-sm">
          <FiSearch className="h-4 w-4 opacity-60" />
          <input
            type="search"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </label>
        <select
          className="select w-full sm:w-44"
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="all">All roles</option>
          {ROLES.map((role) => (
            <option key={role} value={role}>
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Plan</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }, (_, i) => (
                  <tr key={i}>
                    <td colSpan={4}>
                      <div className="skeleton h-10 w-full rounded-xl" />
                    </td>
                  </tr>
                ))
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-base-content/65">
                    No users match your search.
                  </td>
                </tr>
              ) : (
                users.map((u) => {
                  const isMe = u._id === myId;
                  return (
                    <tr key={u._id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <Avatar src={u.image} name={u.name} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-base-content">
                              {u.name || "Unnamed"}
                              {isMe && (
                                <span className="badge badge-primary badge-xs ml-2">You</span>
                              )}
                            </p>
                            <p className="truncate text-xs text-base-content/60">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <select
                          className="select select-sm w-32"
                          value={u.role}
                          disabled={isMe}
                          title={isMe ? "You cannot change your own role" : undefined}
                          onChange={(e) => {
                            if (e.target.value !== u.role) {
                              setPendingChange({ user: u, role: e.target.value });
                            }
                          }}
                        >
                          {ROLES.map((role) => (
                            <option key={role} value={role}>
                              {role.charAt(0).toUpperCase() + role.slice(1)}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <span
                          className={`badge badge-sm font-semibold ${
                            u.plan === "pro" ? "badge-accent" : "badge-ghost"
                          }`}
                        >
                          {u.plan === "pro" ? "Pro" : "Free"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap text-sm">{formatDate(u.createdAt)}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <Pagination pagination={pagination} onPageChange={setPage} />
      </div>

      <ConfirmModal
        open={Boolean(pendingChange)}
        title="Change user role?"
        message={
          pendingChange
            ? `Change ${pendingChange.user.name || pendingChange.user.email} from ${pendingChange.user.role} to ${pendingChange.role}?${
                pendingChange.role === "admin"
                  ? " This gives full admin access to the platform."
                  : ""
              }`
            : ""
        }
        confirmLabel="Change role"
        variant="primary"
        loading={saving}
        onConfirm={confirmRoleChange}
        onCancel={() => setPendingChange(null)}
      />
    </div>
  );
}