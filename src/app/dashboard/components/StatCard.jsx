export default function StatCard({ label, value, helper, icon: Icon, tone = "primary" }) {
  const tones = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
    accent: "bg-accent/15 text-accent",
    success: "bg-success/12 text-success",
    warning: "bg-warning/15 text-warning",
    neutral: "bg-base-200 text-base-content/75",
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-base-300 bg-base-100 p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-base-content/70">{label}</p>
        {Icon && (
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
              tones[tone] || tones.primary
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      <div className="mt-3">
        <p className="font-heading text-3xl font-extrabold tracking-tight text-base-content">
          {value}
        </p>
        {helper && (
          <p className="mt-1 text-xs text-base-content/60">{helper}</p>
        )}
      </div>
    </div>
  );
}
