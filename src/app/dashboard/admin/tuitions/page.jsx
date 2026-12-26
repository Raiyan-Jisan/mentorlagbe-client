"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiCheck, FiEye, FiSearch, FiX } from "react-icons/fi";
import { apiRequest } from "@/lib/api";
import { formatBDT } from "@/lib/tuitions";
import { formatDate } from "@/lib/format";
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import ConfirmModal from "@/app/dashboard/components/ConfirmModal";
import Pagination from "@/app/dashboard/components/Pagination";
import StatusBadge from "@/app/dashboard/components/StatusBadge";

const TABS = [
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
  { key: "all", label: "All" },
];

export default function AdminTuitionsPage() {
  const [tuitions, setTuitions] = useState([]);
  const [counts, setCounts] = useState({ all: 0, pending: 0, approved: 0, rejected: 0 });
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("pending");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [decision, setDecision] = useState(null);
  const [deciding, setDeciding] = useState(false);
  const [details, setDetails] = useState(null);

  const debouncedSearch = useDebouncedValue(search);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({ page: String(page), limit: "8" });
    if (tab !== "all") params.set("status", tab);
    if (debouncedSearch.trim()) params.set("search", debouncedSearch.trim());

    setLoading(true);
    apiRequest(`/api/admin/tuitions?${params.toString()}`)
      .then((res) => {
        if (!active) return;
        setTuitions(res?.tuitions || []);
        setCounts(res?.counts || { all: 0, pending: 0, approved: 0, rejected: 0 });
        setPagination(res?.pagination || null);
      })
      .catch((err) => {
        if (active) toast.error(err?.message || "Could not load tuitions.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [tab, page, debouncedSearch, refreshKey]);

  const confirmDecision = async () => {
    if (!decision) return;
    setDeciding(true);
    try {
      const res = await apiRequest(
        `/api/admin/tuitions/${decision.tuition._id}/approval`,
        { method: "PATCH", body: { status: decision.status } },
      );
      toast.success(res?.message || "Tuition updated.");
      setDecision(null);
      setRefreshKey((key) => key + 1);
    } catch (err) {
      toast.error(err?.message || "Could not update the tuition.");
    } finally {
      setDeciding(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
          Tuition Approvals
        </h1>
        <p className="mt-1 text-sm text-base-content/70">
          Only approved and active tuitions appear on the public Browse page.
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setTab(item.key);
                setPage(1);
              }}
              className={`btn btn-sm ${
                tab === item.key ? "btn-primary" : "btn-outline border-base-300"
              }`}
            >
              {item.label}
              <span className="badge badge-sm">{counts[item.key] ?? 0}</span>
            </button>
          ))}
        </div>
        <label className="input w-full lg:max-w-sm">
          <FiSearch className="h-4 w-4 opacity-60" />
          <input
            type="search"
            placeholder="Search title, subject or tutor"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </label>
      </div>

      <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Tuition</th>
                <th>Tutor</th>
                <th>Fee</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 4 }, (_, i) => (
                  <tr key={i}>
                    <td colSpan={5}>
                      <div className="skeleton h-14 w-full rounded-xl" />
                    </td>
                  </tr>
                ))
              ) : tuitions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-base-content/65">
                    No tuitions in this list.
                  </td>
                </tr>
              ) : (
                tuitions.map((t) => (
                  <tr key={t._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        {t.bannerImage ? (
                          <img
                            src={t.bannerImage}
                            alt=""
                            className="h-12 w-16 shrink-0 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="h-12 w-16 shrink-0 rounded-lg bg-base-200" />
                        )}
                        <div className="min-w-0">
                          <p className="line-clamp-1 max-w-56 font-semibold text-base-content">
                            {t.title}
                          </p>
                          <p className="text-xs text-base-content/60">
                            {t.subject} · {t.classLevel} · {t.mode}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <p className="max-w-40 truncate text-sm font-medium">{t.tutorName || "—"}</p>
                      <p className="max-w-40 truncate text-xs text-base-content/60">{t.tutorEmail}</p>
                    </td>
                    <td className="whitespace-nowrap text-sm">{formatBDT(t.monthlyFee)}/mo</td>
                    <td>
                      <StatusBadge status={t.approvalStatus} />
                    </td>
                    <td>
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => setDetails(t)}
                        >
                          <FiEye /> Details
                        </button>
                        {t.approvalStatus !== "approved" && (
                          <button
                            type="button"
                            className="btn btn-outline btn-success btn-sm"
                            onClick={() => setDecision({ tuition: t, status: "approved" })}
                          >
                            <FiCheck /> Approve
                          </button>
                        )}
                        {t.approvalStatus !== "rejected" && (
                          <button
                            type="button"
                            className="btn btn-outline btn-error btn-sm"
                            onClick={() => setDecision({ tuition: t, status: "rejected" })}
                          >
                            <FiX /> Reject
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <Pagination pagination={pagination} onPageChange={setPage} />
      </div>

      <ConfirmModal
        open={Boolean(decision)}
        title={decision?.status === "approved" ? "Approve this tuition?" : "Reject this tuition?"}
        message={
          decision
            ? decision.status === "approved"
              ? `"${decision.tuition.title}" will become visible on the public Browse page.`
              : `"${decision.tuition.title}" will be hidden from the public Browse page.`
            : ""
        }
        confirmLabel={decision?.status === "approved" ? "Approve" : "Reject"}
        variant={decision?.status === "approved" ? "success" : "error"}
        loading={deciding}
        onConfirm={confirmDecision}
        onCancel={() => setDecision(null)}
      />

      {/* Details dialog: lets the admin read the full post before deciding */}
      {details && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => setDetails(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-base-300 bg-base-100 p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setDetails(null)}
              aria-label="Close details"
              className="btn btn-ghost btn-square btn-sm absolute right-4 top-4"
            >
              <FiX className="h-4 w-4" />
            </button>
            {details.bannerImage && (
              <img
                src={details.bannerImage}
                alt=""
                className="mb-4 aspect-video w-full rounded-xl object-cover"
              />
            )}
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={details.approvalStatus} />
              <span className="text-xs text-base-content/60">
                Posted {formatDate(details.createdAt)}
              </span>
            </div>
            <h2 className="mt-2 font-heading text-xl font-bold text-base-content">
              {details.title}
            </h2>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-base-content/60">Subject</dt><dd className="font-medium">{details.subject}</dd></div>
              <div><dt className="text-base-content/60">Class level</dt><dd className="font-medium">{details.classLevel}</dd></div>
              <div><dt className="text-base-content/60">Mode</dt><dd className="font-medium">{details.mode}</dd></div>
              <div><dt className="text-base-content/60">Location</dt><dd className="font-medium">{details.location}</dd></div>
              <div><dt className="text-base-content/60">Monthly fee</dt><dd className="font-medium">{formatBDT(details.monthlyFee)}</dd></div>
              <div><dt className="text-base-content/60">Days per week</dt><dd className="font-medium">{details.daysPerWeek}</dd></div>
              <div><dt className="text-base-content/60">Tutor</dt><dd className="font-medium">{details.tutorName} ({details.tutorEmail})</dd></div>
            </dl>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-base-content/80">
              {details.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}