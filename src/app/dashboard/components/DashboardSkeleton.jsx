export default function DashboardSkeleton({ cards = 4, rows = 4 }) {
  return (
    <div className="space-y-6" aria-busy="true">
      <div className="space-y-2">
        <div className="skeleton h-8 w-56 rounded-lg" />
        <div className="skeleton h-4 w-80 max-w-full rounded-md" />
      </div>
      {cards > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: cards }, (_, i) => (
            <div key={i} className="rounded-2xl border border-base-300 bg-base-100 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="skeleton h-4 w-28 rounded-md" />
                <div className="skeleton h-9 w-9 rounded-xl" />
              </div>
              <div className="skeleton h-8 w-16 rounded-md" />
            </div>
          ))}
        </div>
      )}
      {rows > 0 && (
        <div className="rounded-2xl border border-base-300 bg-base-100 p-5 space-y-3">
          {Array.from({ length: rows }, (_, i) => (
            <div key={i} className="skeleton h-12 w-full rounded-xl" />
          ))}
        </div>
      )}
    </div>
  );
}
