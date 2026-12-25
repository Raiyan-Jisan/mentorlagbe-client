"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiAward, FiCalendar, FiCheck, FiMail, FiPhone, FiX } from "react-icons/fi";
import { apiRequest } from "@/lib/api";
import Avatar from "@/app/components/Avatar";
import StatusBadge from "../../components/StatusBadge";
import ConfirmModal from "../../components/ConfirmModal";
import DashboardSkeleton from "../../components/DashboardSkeleton";

const FILTER_TABS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "accepted", label: "Accepted" },
  { key: "rejected", label: "Rejected" },
];

export default function TutorApplicantsPage() {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [decision, setDecision] = useState(null); // { app, status }
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    let active = true;
    apiRequest("/api/applications/tutor")
      .then((res) => {
        if (active) setApplications(res?.applications || []);
      })
      .catch((err) => {
        if (active) toast.error(err?.message || "Could not load applicants.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered =
    filter === "all"
      ? applications
      : applications.filter((a) => a.status === filter);

  const handleConfirmDecision = async () => {
    if (!decision) return;
    setUpdating(true);
    try {
      const res = await apiRequest(
        `/api/applications/${decision.app._id}/status`,
        {
          method: "PATCH",
          body: { status: decision.status },
        },
      );
      setApplications((prev) =>
        prev.map((item) =>
          item._id === decision.app._id
            ? { ...item, status: res?.application?.status || decision.status }
            : item,
        ),
      );
      toast.success(
        decision.status === "accepted"
          ? "Applicant accepted."
          : "Applicant rejected.",
      );
      setDecision(null);
    } catch (err) {
      toast.error(err?.message || "Could not update applicant status.");
    } finally {
      setUpdating(false);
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
            Manage applicants
          </h1>
          <p className="mt-1 text-sm text-base-content/70">
            Review students who applied to your own tuitions. Pro students display a Priority badge.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-base-300 bg-base-100 p-1">
          {FILTER_TABS.map((tab) => {
            const count =
              tab.key === "all"
                ? applications.length
                : applications.filter((a) => a.status === tab.key).length;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filter === tab.key
                    ? "bg-primary text-primary-content"
                    : "text-base-content/70 hover:bg-base-200"
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 p-12 text-center">
          <h2 className="font-heading text-xl font-bold text-base-content">
            No {filter === "all" ? "" : `${filter} `}applicants found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-base-content/70">
            Applications submitted by students to your approved tuitions will appear here.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((app) => {
            const isPriority = app.studentPlan === "pro";
            return (
              <article
                key={app._id}
                className={`rounded-2xl border bg-base-100 p-5 ${
                  isPriority ? "border-accent/45" : "border-base-300"
                }`}
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <Avatar src={app.studentImage} name={app.studentName} size="lg" />
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-heading text-lg font-bold text-base-content">
                          {app.studentName}
                        </h2>
                        {isPriority && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent">
                            <FiAward className="h-3.5 w-3.5" />
                            Priority
                          </span>
                        )}
                        <StatusBadge status={app.status} />
                      </div>
                      <p className="text-sm font-medium text-primary">
                        {app.tuitionTitle}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-base-content/70">
                        <span className="inline-flex items-center gap-1">
                          <FiMail className="h-3.5 w-3.5" />
                          {app.studentEmail}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FiPhone className="h-3.5 w-3.5" />
                          {app.studentPhone}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FiCalendar className="h-3.5 w-3.5" />
                          {app.preferredSchedule}
                        </span>
                      </div>
                      {app.studentNote && (
                        <p className="mt-2 rounded-xl bg-base-200/70 px-3.5 py-2.5 text-sm text-base-content/80">
                          {app.studentNote}
                        </p>
                      )}
                    </div>
                  </div>

                  {app.status === "pending" && (
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setDecision({ app, status: "accepted" })}
                        className="btn btn-success btn-sm gap-1.5 px-4 font-semibold"
                      >
                        <FiCheck className="h-4 w-4" />
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => setDecision({ app, status: "rejected" })}
                        className="btn btn-outline btn-error btn-sm gap-1.5 px-4 font-semibold"
                      >
                        <FiX className="h-4 w-4" />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ConfirmModal
        open={Boolean(decision)}
        title={
          decision?.status === "accepted"
            ? "Accept applicant?"
            : "Reject applicant?"
        }
        message={
          decision
            ? `${decision.status === "accepted" ? "Accept" : "Reject"} ${decision.app.studentName}'s application for "${decision.app.tuitionTitle}"? Decisions cannot be reverted once saved.`
            : ""
        }
        confirmLabel={
          decision?.status === "accepted" ? "Accept Student" : "Reject Application"
        }
        variant={decision?.status === "accepted" ? "success" : "error"}
        loading={updating}
        onConfirm={handleConfirmDecision}
        onCancel={() => setDecision(null)}
      />
    </div>
  );
}
