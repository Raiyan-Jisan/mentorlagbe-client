"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FiEdit2,
  FiPlusCircle,
  FiPower,
  FiTrash2,
  FiUsers,
  FiX,
} from "react-icons/fi";
import { apiRequest } from "@/lib/api";
import {
  CLASS_LEVELS,
  TUITION_MODES,
  TUITION_SUBJECTS,
  formatBDT,
} from "@/lib/tuitions";
import StatusBadge from "../../components/StatusBadge";
import ConfirmModal from "../../components/ConfirmModal";
import DashboardSkeleton from "../../components/DashboardSkeleton";

export default function MyTuitionsPage() {
  const [tuitions, setTuitions] = useState([]);
  const [quota, setQuota] = useState({ used: 0, limit: 2 });
  const [loading, setLoading] = useState(true);
  const [togglingId, setTogglingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  const loadTuitions = async () => {
    try {
      const res = await apiRequest("/api/tuitions/mine");
      setTuitions(res?.tuitions || []);
      setQuota({ used: res?.used ?? 0, limit: res?.limit ?? null });
    } catch (err) {
      toast.error(err?.message || "Could not load your tuitions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTuitions();
  }, []);

  const handleToggle = async (tuition) => {
    setTogglingId(tuition._id);
    try {
      const res = await apiRequest(`/api/tuitions/${tuition._id}/toggle`, {
        method: "PATCH",
      });
      setTuitions((prev) =>
        prev.map((item) =>
          item._id === tuition._id ? { ...item, ...res.tuition } : item,
        ),
      );
      toast.success(res?.message || "Tuition status updated.");
    } catch (err) {
      toast.error(err?.message || "Could not update status.");
    } finally {
      setTogglingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiRequest(`/api/tuitions/${deleteTarget._id}`, {
        method: "DELETE",
      });
      setTuitions((prev) => prev.filter((item) => item._id !== deleteTarget._id));
      setQuota((prev) => ({ ...prev, used: Math.max(0, prev.used - 1) }));
      toast.success("Tuition deleted.");
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err?.message || "Could not delete tuition.");
    } finally {
      setDeleting(false);
    }
  };

  const openEdit = (tuition) => {
    setEditTarget(tuition);
    setEditForm({
      title: tuition.title || "",
      subject: tuition.subject || TUITION_SUBJECTS[0],
      classLevel: tuition.classLevel || CLASS_LEVELS[0],
      mode: tuition.mode || TUITION_MODES[0],
      location: tuition.location || "",
      monthlyFee: String(tuition.monthlyFee || ""),
      daysPerWeek: String(tuition.daysPerWeek || "3"),
      bannerImage: tuition.bannerImage || "",
      description: tuition.description || "",
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editTarget || !editForm) return;
    setSavingEdit(true);
    try {
      const res = await apiRequest(`/api/tuitions/${editTarget._id}`, {
        method: "PATCH",
        body: {
          title: editForm.title.trim(),
          subject: editForm.subject,
          classLevel: editForm.classLevel,
          mode: editForm.mode,
          location: editForm.location.trim(),
          monthlyFee: Number(editForm.monthlyFee),
          daysPerWeek: Number(editForm.daysPerWeek),
          bannerImage: editForm.bannerImage.trim(),
          description: editForm.description.trim(),
        },
      });
      setTuitions((prev) =>
        prev.map((item) =>
          item._id === editTarget._id ? { ...item, ...res.tuition } : item,
        ),
      );
      toast.success("Tuition updated.");
      setEditTarget(null);
      setEditForm(null);
    } catch (err) {
      toast.error(err?.message || "Could not update tuition.");
    } finally {
      setSavingEdit(false);
    }
  };

  if (loading) {
    return <DashboardSkeleton cards={0} rows={5} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
            My tuitions
          </h1>
          <p className="mt-1 text-sm text-base-content/70">
            Edit details, toggle active or closed status, and track admin approval.{" "}
            {quota.limit !== null && (
              <span className="font-medium text-base-content">
                ({quota.used}/{quota.limit} free posts used)
              </span>
            )}
          </p>
        </div>
        <Link
          href="/dashboard/tutor/post-tuition"
          className="btn btn-primary btn-sm gap-2 px-5 font-semibold self-start sm:self-auto"
        >
          <FiPlusCircle className="h-4 w-4" />
          Post a Tuition
        </Link>
      </div>

      {tuitions.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 p-12 text-center">
          <h2 className="font-heading text-xl font-bold text-base-content">
            No tuitions posted yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-base-content/70">
            Publish your first tuition batch to reach students looking for your subject.
          </p>
          <Link
            href="/dashboard/tutor/post-tuition"
            className="btn btn-primary btn-sm mt-5 px-5 font-semibold"
          >
            Post Your First Tuition
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {tuitions.map((t) => (
            <article
              key={t._id}
              className="flex flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 sm:flex-row"
            >
              <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-base-200 sm:aspect-auto sm:w-44">
                {t.bannerImage ? (
                  <img
                    src={t.bannerImage}
                    alt={t.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-heading text-sm font-bold text-primary/60">
                    {t.subject}
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <StatusBadge status={t.approvalStatus} />
                  <StatusBadge status={t.isActive ? "active" : "closed"} />
                  <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-base-content/65">
                    <FiUsers className="h-3.5 w-3.5" />
                    {t.applicantCount ?? 0}
                  </span>
                </div>

                <h2 className="mt-2.5 font-heading text-base font-bold text-base-content line-clamp-2">
                  {t.title}
                </h2>
                <p className="mt-1 text-xs text-base-content/65">
                  {t.subject} &bull; {t.classLevel} &bull; {t.mode} &bull; {t.daysPerWeek}d/wk
                </p>
                <p className="mb-3 mt-1.5 font-heading text-lg font-extrabold text-primary">
                  {formatBDT(t.monthlyFee)}
                  <span className="ml-1 text-xs font-normal text-base-content/60">/month</span>
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-base-200 pt-3">
                  <button
                    type="button"
                    onClick={() => openEdit(t)}
                    className="btn btn-outline btn-xs gap-1 border-base-300"
                  >
                    <FiEdit2 className="h-3 w-3" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggle(t)}
                    disabled={togglingId === t._id}
                    className="btn btn-outline btn-xs gap-1 border-base-300"
                  >
                    <FiPower className="h-3 w-3" />
                    {t.isActive ? "Close" : "Activate"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(t)}
                    className="btn btn-ghost btn-xs ml-auto gap-1 text-error hover:bg-error/10"
                  >
                    <FiTrash2 className="h-3 w-3" />
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Edit Tuition Modal */}
      {editTarget && editForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => !savingEdit && setEditTarget(null)}
            aria-hidden="true"
          />
          <form
            onSubmit={handleSaveEdit}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-base-300 bg-base-100 p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between gap-2 border-b border-base-200 pb-3">
              <h2 className="font-heading text-xl font-bold text-base-content">
                Edit tuition
              </h2>
              <button
                type="button"
                onClick={() => setEditTarget(null)}
                disabled={savingEdit}
                className="btn btn-ghost btn-square btn-sm"
                aria-label="Close modal"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Title</label>
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm((f) => ({ ...f, title: e.target.value }))}
                className="input input-bordered w-full bg-base-100"
                required
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-sm font-medium">Subject</label>
                <select
                  value={editForm.subject}
                  onChange={(e) => setEditForm((f) => ({ ...f, subject: e.target.value }))}
                  className="select select-bordered w-full bg-base-100"
                >
                  {TUITION_SUBJECTS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Class Level</label>
                <select
                  value={editForm.classLevel}
                  onChange={(e) => setEditForm((f) => ({ ...f, classLevel: e.target.value }))}
                  className="select select-bordered w-full bg-base-100"
                >
                  {CLASS_LEVELS.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Mode</label>
                <select
                  value={editForm.mode}
                  onChange={(e) => setEditForm((f) => ({ ...f, mode: e.target.value }))}
                  className="select select-bordered w-full bg-base-100"
                >
                  {TUITION_MODES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-sm font-medium">Location / Platform</label>
                <input
                  type="text"
                  value={editForm.location}
                  onChange={(e) => setEditForm((f) => ({ ...f, location: e.target.value }))}
                  className="input input-bordered w-full bg-base-100"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Monthly Fee (BDT)</label>
                <input
                  type="number"
                  min="1"
                  value={editForm.monthlyFee}
                  onChange={(e) => setEditForm((f) => ({ ...f, monthlyFee: e.target.value }))}
                  className="input input-bordered w-full bg-base-100"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Days / Week</label>
                <select
                  value={editForm.daysPerWeek}
                  onChange={(e) => setEditForm((f) => ({ ...f, daysPerWeek: e.target.value }))}
                  className="select select-bordered w-full bg-base-100"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Banner Image URL</label>
              <input
                type="url"
                value={editForm.bannerImage}
                onChange={(e) => setEditForm((f) => ({ ...f, bannerImage: e.target.value }))}
                className="input input-bordered w-full bg-base-100"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Description</label>
              <textarea
                rows={4}
                value={editForm.description}
                onChange={(e) => setEditForm((f) => ({ ...f, description: e.target.value }))}
                className="textarea textarea-bordered w-full bg-base-100"
                required
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setEditTarget(null)}
                disabled={savingEdit}
                className="btn btn-outline border-base-300 px-5"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="btn btn-primary px-6 font-semibold"
              >
                {savingEdit ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete tuition?"
        message={
          deleteTarget
            ? `Permanently delete "${deleteTarget.title}" and remove all applications linked to it? This cannot be undone.`
            : ""
        }
        confirmLabel="Delete Tuition"
        cancelLabel="Cancel"
        variant="error"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
