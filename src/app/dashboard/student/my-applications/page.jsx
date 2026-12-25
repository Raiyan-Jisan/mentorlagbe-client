"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiCalendar, FiExternalLink, FiTrash2 } from "react-icons/fi";
import { apiRequest } from "@/lib/api";
import { formatBDT } from "@/lib/tuitions";
import StatusBadge from "@/app/dashboard/components/StatusBadge";
import ConfirmModal from "@/app/dashboard/components/ConfirmModal";
import DashboardSkeleton from "@/app/dashboard/components/DashboardSkeleton";

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const loadApplications = async () => {
    try {
      const res = await apiRequest("/api/applications/mine");
      setApplications(res?.applications || []);
    } catch (err) {
      toast.error(err?.message || "Could not load your applications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleConfirmCancel = async () => {
    if (!cancelTarget) return;
    setCancelling(true);
    try {
      await apiRequest(`/api/applications/${cancelTarget._id}`, {
        method: "DELETE",
      });
      setApplications((prev) => prev.filter((item) => item._id !== cancelTarget._id));
      toast.success("Application cancelled.");
      setCancelTarget(null);
    } catch (err) {
      toast.error(err?.message || "Could not cancel application.");
    } finally {
      setCancelling(false);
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
            My applications
          </h1>
          <p className="mt-1 text-sm text-base-content/70">
            View every tuition you applied for. Pending requests can be cancelled anytime.
          </p>
        </div>
        <Link href="/tuitions" className="btn btn-primary btn-sm px-5 font-semibold self-start sm:self-auto">
          Browse More Tuitions
        </Link>
      </div>

      {applications.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 p-12 text-center">
          <h2 className="font-heading text-xl font-bold text-base-content">
            You have not applied to any tuitions yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-base-content/70">
            Explore approved home and online tuition batches and submit an application
            with your preferred schedule.
          </p>
          <Link href="/tuitions" className="btn btn-primary btn-sm mt-5 px-5 font-semibold">
            Browse Tuitions
          </Link>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-2xl border border-base-300 bg-base-100 md:block">
            <div className="overflow-x-auto">
              <table className="table w-full text-sm">
                <thead>
                  <tr className="text-base-content/65">
                    <th>Tuition Title</th>
                    <th>Tutor</th>
                    <th>Monthly Fee</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={app._id} className="hover:bg-base-200/40">
                      <td>
                        <Link
                          href={`/tuitions/${app.tuitionId}`}
                          className="inline-flex items-center gap-1.5 font-semibold text-base-content hover:text-primary"
                        >
                          {app.tuitionTitle}
                          <FiExternalLink className="h-3.5 w-3.5 opacity-60" />
                        </Link>
                        <p className="text-xs text-base-content/60">{app.subject}</p>
                      </td>
                      <td>
                        <p className="font-medium text-base-content">{app.tutorName || "Tutor"}</p>
                        <p className="text-xs text-base-content/60">{app.tutorEmail}</p>
                      </td>
                      <td className="font-semibold text-primary">
                        {formatBDT(app.monthlyFee)}
                      </td>
                      <td className="text-xs text-base-content/70">
                        {app.appliedAt
                          ? new Date(app.appliedAt).toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                          : "—"}
                      </td>
                      <td>
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="text-right">
                        {app.status === "pending" ? (
                          <button
                            type="button"
                            onClick={() => setCancelTarget(app)}
                            className="btn btn-ghost btn-xs gap-1.5 text-error hover:bg-error/10"
                          >
                            <FiTrash2 className="h-3.5 w-3.5" />
                            Cancel
                          </button>
                        ) : (
                          <span className="text-xs text-base-content/45">Locked</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile card grid */}
          <div className="grid gap-4 md:hidden">
            {applications.map((app) => (
              <div
                key={app._id}
                className="rounded-2xl border border-base-300 bg-base-100 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/tuitions/${app.tuitionId}`}
                      className="font-heading text-base font-bold text-base-content hover:text-primary"
                    >
                      {app.tuitionTitle}
                    </Link>
                    <p className="text-xs text-base-content/60">{app.subject}</p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>

                <div className="text-xs text-base-content/70 space-y-1 border-t border-base-200 pt-3">
                  <p>
                    <span className="font-medium text-base-content">Tutor:</span>{" "}
                    {app.tutorName || "Tutor"} ({app.tutorEmail})
                  </p>
                  <p>
                    <span className="font-medium text-base-content">Fee:</span>{" "}
                    <span className="font-semibold text-primary">{formatBDT(app.monthlyFee)}/mo</span>
                  </p>
                  <p className="inline-flex items-center gap-1.5">
                    <FiCalendar className="h-3.5 w-3.5" />
                    Applied{" "}
                    {app.appliedAt
                      ? new Date(app.appliedAt).toLocaleDateString("en-GB")
                      : "—"}
                  </p>
                </div>

                {app.status === "pending" && (
                  <button
                    type="button"
                    onClick={() => setCancelTarget(app)}
                    className="btn btn-outline btn-error btn-sm w-full gap-1.5"
                  >
                    <FiTrash2 className="h-3.5 w-3.5" />
                    Cancel Application
                  </button>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      <ConfirmModal
        open={Boolean(cancelTarget)}
        title="Cancel application?"
        message={
          cancelTarget
            ? `Remove your pending application for "${cancelTarget.tuitionTitle}"? You can re-apply later if the tuition stays open.`
            : ""
        }
        confirmLabel="Cancel Application"
        cancelLabel="Keep It"
        variant="error"
        loading={cancelling}
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancelTarget(null)}
      />
    </div>
  );
}
