const STATUS_MAP = {
  pending: {
    label: "Pending",
    cls: "bg-warning/15 text-amber-800 dark:text-amber-300 border-warning/35",
  },
  accepted: {
    label: "Accepted",
    cls: "bg-success/12 text-emerald-800 dark:text-emerald-300 border-success/35",
  },
  approved: {
    label: "Approved",
    cls: "bg-success/12 text-emerald-800 dark:text-emerald-300 border-success/35",
  },
  rejected: {
    label: "Rejected",
    cls: "bg-error/12 text-red-800 dark:text-red-300 border-error/35",
  },
  active: {
    label: "Active",
    cls: "bg-teal-500/12 text-teal-800 dark:text-teal-300 border-teal-500/30",
  },
  closed: {
    label: "Closed",
    cls: "bg-base-200 text-base-content/70 border-base-300",
  },
};

export default function StatusBadge({ status }) {
  const key = String(status || "pending").toLowerCase();
  const cfg = STATUS_MAP[key] || {
    label: status || "Unknown",
    cls: "bg-base-200 text-base-content/70 border-base-300",
  };

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${cfg.cls}`}
    >
      {cfg.label}
    </span>
  );
}
