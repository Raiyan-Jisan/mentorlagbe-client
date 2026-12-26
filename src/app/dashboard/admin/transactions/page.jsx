"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiCreditCard, FiDollarSign, FiSearch } from "react-icons/fi";
import { apiRequest } from "@/lib/api";
import { formatDate, formatUSD } from "@/lib/format";
import { useDebouncedValue } from "@/lib/useDebouncedValue";
import Pagination from "@/app/dashboard/components/Pagination";
import StatCard from "@/app/dashboard/components/StatCard";

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ revenue: 0, count: 0 });
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebouncedValue(search);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({ page: String(page), limit: "10" });
    if (debouncedSearch.trim()) params.set("search", debouncedSearch.trim());

    setLoading(true);
    apiRequest(`/api/admin/transactions?${params.toString()}`)
      .then((res) => {
        if (!active) return;
        setTransactions(res?.transactions || []);
        setSummary(res?.summary || { revenue: 0, count: 0 });
        setPagination(res?.pagination || null);
      })
      .catch((err) => {
        if (active) toast.error(err?.message || "Could not load transactions.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page, debouncedSearch]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
          Transactions
        </h1>
        <p className="mt-1 text-sm text-base-content/70">
          Stripe payment records. These are read-only and cannot be edited.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard
          label="Total Revenue"
          value={formatUSD(summary.revenue)}
          icon={FiDollarSign}
          tone="success"
        />
        <StatCard
          label="Successful Payments"
          value={summary.count}
          icon={FiCreditCard}
          tone="primary"
        />
      </div>

      <label className="input w-full sm:max-w-sm">
        <FiSearch className="h-4 w-4 opacity-60" />
        <input
          type="search"
          placeholder="Search name, email or transaction ID"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </label>

      <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Transaction ID</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 4 }, (_, i) => (
                  <tr key={i}>
                    <td colSpan={7}>
                      <div className="skeleton h-10 w-full rounded-xl" />
                    </td>
                  </tr>
                ))
              ) : transactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-base-content/65">
                    No payments recorded yet. Pro plan purchases will appear here.
                  </td>
                </tr>
              ) : (
                transactions.map((t) => (
                  <tr key={t._id}>
                    <td>
                      <p className="max-w-44 truncate font-semibold">{t.userName || "—"}</p>
                      <p className="max-w-44 truncate text-xs text-base-content/60">{t.userEmail}</p>
                    </td>
                    <td className="capitalize">{t.userRole || "—"}</td>
                    <td>{t.planName || "—"}</td>
                    <td className="whitespace-nowrap font-semibold">{formatUSD(t.amount)}</td>
                    <td>
                      <span className="block max-w-40 truncate font-mono text-xs" title={t.transactionId}>
                        {t.transactionId || "—"}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-success badge-sm font-semibold capitalize">
                        {t.paymentStatus}
                      </span>
                    </td>
                    <td className="whitespace-nowrap text-sm">{formatDate(t.paidAt)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <Pagination pagination={pagination} onPageChange={setPage} />
      </div>
    </div>
  );
}