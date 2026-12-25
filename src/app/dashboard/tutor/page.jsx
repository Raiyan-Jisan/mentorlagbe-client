"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FiArrowRight,
  FiBookOpen,
  FiCheckCircle,
  FiPlusCircle,
  FiStar,
  FiUsers,
} from "react-icons/fi";
import { apiRequest } from "@/lib/api";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import DashboardSkeleton from "../components/DashboardSkeleton";

export default function TutorDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiRequest("/api/dashboard/tutor")
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) toast.error(err?.message || "Could not load tutor stats.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <DashboardSkeleton cards={4} rows={4} />;
  }

  const stats = data?.stats || {
    totalPosted: 0,
    approvedActive: 0,
    pendingApproval: 0,
    rejectedTuitions: 0,
    totalApplicants: 0,
    pendingApplicants: 0,
    plan: "free",
    postLimit: 2,
  };
  const recent = data?.recentApplicants || [];
  const isPro = stats.plan === "pro";

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
            Tutor overview
          </h1>
          <p className="mt-1 text-sm text-base-content/70">
            Manage your tuition batches, monitor approvals, and review incoming applicants.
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Tuitions Posted"
          value={stats.totalPosted}
          helper={
            isPro
              ? "Unlimited posts enabled"
              : `${stats.totalPosted} of ${stats.postLimit} free slots used`
          }
          icon={FiBookOpen}
          tone="primary"
        />
        <StatCard
          label="Active / Approved"
          value={stats.approvedActive}
          helper={
            stats.pendingApproval > 0
              ? `${stats.pendingApproval} awaiting approval`
              : "Live in directory"
          }
          icon={FiCheckCircle}
          tone="success"
        />
        <StatCard
          label="Total Applicants"
          value={stats.totalApplicants}
          helper={
            stats.pendingApplicants > 0
              ? `${stats.pendingApplicants} pending review`
              : "Across all your batches"
          }
          icon={FiUsers}
          tone="secondary"
        />
        <StatCard
          label="Current Plan"
          value={isPro ? "Pro" : "Free"}
          helper={isPro ? "Verified Pro Tutor" : "Max 2 tuition posts"}
          icon={FiStar}
          tone="accent"
        />
      </div>

      {!isPro && stats.totalPosted >= (stats.postLimit || 2) && (
        <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-accent/40 bg-accent/10 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-heading text-base font-bold text-base-content">
              Free plan post limit reached
            </h2>
            <p className="mt-0.5 text-sm text-base-content/75">
              You have used all {stats.postLimit} free tuition slots. Upgrade to Pro
              Tutor ($15 one-time) for unlimited posts and a Verified badge.
            </p>
          </div>
          <Link href="/pricing" className="btn btn-accent btn-sm px-5 font-semibold shrink-0">
            View Pro Plan
          </Link>
        </div>
      )}

      <div className="rounded-2xl border border-base-300 bg-base-100 overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-base-200 px-5 py-4">
          <h2 className="font-heading text-base font-bold text-base-content">
            Recent applicants
          </h2>
          <Link
            href="/dashboard/tutor/applicants"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Review all
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="p-8 text-center">
            <p className="font-heading text-base font-bold text-base-content">
              No applicants yet
            </p>
            <p className="mt-1 text-sm text-base-content/65">
              Once an admin approves your tuitions, student requests will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table w-full text-sm">
              <thead>
                <tr className="text-base-content/65">
                  <th>Student</th>
                  <th>Tuition</th>
                  <th>Preferred Schedule</th>
                  <th>Applied</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((app) => (
                  <tr key={app._id} className="hover:bg-base-200/40">
                    <td>
                      <p className="font-semibold text-base-content">{app.studentName}</p>
                      <p className="text-xs text-base-content/60">{app.studentEmail}</p>
                    </td>
                    <td className="font-medium text-base-content">{app.tuitionTitle}</td>
                    <td className="text-xs text-base-content/75">{app.preferredSchedule}</td>
                    <td className="text-xs text-base-content/70">
                      {app.appliedAt ? new Date(app.appliedAt).toLocaleDateString("en-GB") : "—"}
                    </td>
                    <td>
                      <StatusBadge status={app.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
