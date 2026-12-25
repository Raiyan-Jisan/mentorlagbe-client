"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FiCheckCircle,
  FiClock,
  FiFileText,
  FiStar,
  FiArrowRight,
} from "react-icons/fi";
import { apiRequest } from "@/lib/api";
import { formatBDT } from "@/lib/tuitions";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import DashboardSkeleton from "../components/DashboardSkeleton";

export default function StudentDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiRequest("/api/dashboard/student")
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) toast.error(err?.message || "Could not load student stats.");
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
    totalApplied: 0,
    accepted: 0,
    pending: 0,
    rejected: 0,
    plan: "free",
  };
  const recent = data?.recentApplications || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
            Student overview
          </h1>
          <p className="mt-1 text-sm text-base-content/70">
            Track your tuition applications, acceptance status, and plan tier.
          </p>
        </div>
        <Link href="/tuitions" className="btn btn-primary btn-sm px-5 font-semibold self-start sm:self-auto">
          Browse Tuitions
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Applied Tuitions"
          value={stats.totalApplied}
          helper={stats.rejected > 0 ? `${stats.rejected} rejected` : "All submitted requests"}
          icon={FiFileText}
          tone="primary"
        />
        <StatCard
          label="Accepted Applications"
          value={stats.accepted}
          helper="Confirmed by tutors"
          icon={FiCheckCircle}
          tone="success"
        />
        <StatCard
          label="Pending Applications"
          value={stats.pending}
          helper="Awaiting tutor review"
          icon={FiClock}
          tone="warning"
        />
        <StatCard
          label="Current Plan"
          value={stats.plan === "pro" ? "Pro" : "Free"}
          helper={stats.plan === "pro" ? "Priority badge active" : "Upgrade in Pricing anytime"}
          icon={FiStar}
          tone="accent"
        />
      </div>

      <div className="rounded-2xl border border-base-300 bg-base-100 overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-base-200 px-5 py-4">
          <h2 className="font-heading text-base font-bold text-base-content">
            Recent applications
          </h2>
          <Link
            href="/dashboard/student/my-applications"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            View all
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="p-8 text-center">
            <p className="font-heading text-base font-bold text-base-content">
              No applications yet
            </p>
            <p className="mt-1 text-sm text-base-content/65">
              Browse approved tuitions and submit your first booking request.
            </p>
            <Link href="/tuitions" className="btn btn-primary btn-sm mt-4 px-5 font-semibold">
              Find a Tuition
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table w-full text-sm">
              <thead>
                <tr className="text-base-content/65">
                  <th>Tuition</th>
                  <th>Tutor</th>
                  <th>Monthly Fee</th>
                  <th>Applied</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((app) => (
                  <tr key={app._id} className="hover:bg-base-200/40">
                    <td>
                      <Link
                        href={`/tuitions/${app.tuitionId}`}
                        className="font-semibold text-base-content hover:text-primary"
                      >
                        {app.tuitionTitle}
                      </Link>
                      <p className="text-xs text-base-content/60">{app.subject}</p>
                    </td>
                    <td>
                      <p className="font-medium text-base-content">{app.tutorName || "Tutor"}</p>
                      <p className="text-xs text-base-content/60">{app.tutorEmail}</p>
                    </td>
                    <td className="font-semibold text-primary">{formatBDT(app.monthlyFee)}</td>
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
