"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FiCheckCircle,
  FiClock,
  FiDollarSign,
  FiFileText,
  FiStar,
  FiUserCheck,
  FiUsers,
} from "react-icons/fi";
import { apiRequest } from "@/lib/api";
import { formatUSD } from "@/lib/format";
import StatCard from "@/app/dashboard/components/StatCard";
import DashboardSkeleton from "@/app/dashboard/components/DashboardSkeleton";

function BarRow({ label, value, total, barClass }) {
  const percent = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="font-medium text-base-content/80">{label}</span>
        <span className="text-base-content/60">
          {value} ({percent}%)
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-base-200">
        <div
          className={`h-full rounded-full ${barClass}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export default function AdminOverviewPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await apiRequest("/api/admin/stats");
        setStats(res?.stats || null);
      } catch (err) {
        toast.error(err?.message || "Could not load platform statistics.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <DashboardSkeleton cards={8} rows={2} />;

  if (!stats) {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
        <p className="font-medium text-base-content">Statistics are not available right now.</p>
        <p className="mt-1 text-sm text-base-content/65">
          Please refresh the page or try again in a moment.
        </p>
      </div>
    );
  }

  const tuitionTotal =
    stats.tuitionsPending + stats.tuitionsApproved + stats.tuitionsRejected;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
          Admin Overview
        </h1>
        <p className="mt-1 text-sm text-base-content/70">
          Live numbers from the platform database.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Users"
          value={stats.totalUsers}
          helper={`${stats.totalAdmins} admin`}
          icon={FiUsers}
          tone="primary"
        />
        <StatCard label="Tutors" value={stats.totalTutors} icon={FiUserCheck} tone="secondary" />
        <StatCard label="Students" value={stats.totalStudents} icon={FiUsers} tone="accent" />
        <StatCard
          label="Pro Members"
          value={stats.proUsers}
          helper={`of ${stats.totalUsers} users`}
          icon={FiStar}
          tone="warning"
        />
        <StatCard
          label="Pending Approvals"
          value={stats.tuitionsPending}
          helper="Tuitions waiting for review"
          icon={FiClock}
          tone="warning"
        />
        <StatCard
          label="Approved Tuitions"
          value={stats.tuitionsApproved}
          icon={FiCheckCircle}
          tone="success"
        />
        <StatCard
          label="Applications"
          value={stats.totalApplications}
          icon={FiFileText}
          tone="neutral"
        />
        <StatCard
          label="Total Revenue"
          value={formatUSD(stats.totalRevenue)}
          helper={`${stats.totalTransactions} payments`}
          icon={FiDollarSign}
          tone="success"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-base-300 bg-base-100 p-5">
          <h2 className="font-heading text-lg font-bold text-base-content">
            Tuitions by status
          </h2>
          <BarRow label="Pending" value={stats.tuitionsPending} total={tuitionTotal} barClass="bg-warning" />
          <BarRow label="Approved" value={stats.tuitionsApproved} total={tuitionTotal} barClass="bg-success" />
          <BarRow label="Rejected" value={stats.tuitionsRejected} total={tuitionTotal} barClass="bg-error" />
        </div>

        <div className="space-y-4 rounded-2xl border border-base-300 bg-base-100 p-5">
          <h2 className="font-heading text-lg font-bold text-base-content">
            Users by role
          </h2>
          <BarRow label="Students" value={stats.totalStudents} total={stats.totalUsers} barClass="bg-accent" />
          <BarRow label="Tutors" value={stats.totalTutors} total={stats.totalUsers} barClass="bg-secondary" />
          <BarRow label="Admins" value={stats.totalAdmins} total={stats.totalUsers} barClass="bg-primary" />
        </div>
      </div>
    </div>
  );
}