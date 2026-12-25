export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-busy="true">
      <div className="mb-8 space-y-3">
        <div className="skeleton h-8 w-56 rounded-lg" />
        <div className="skeleton h-4 w-96 max-w-full rounded-md" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-base-300 bg-base-100 p-4 space-y-4"
          >
            <div className="skeleton h-44 w-full rounded-xl" />
            <div className="skeleton h-5 w-3/4 rounded-md" />
            <div className="skeleton h-4 w-1/2 rounded-md" />
            <div className="flex items-center justify-between pt-2">
              <div className="skeleton h-5 w-24 rounded-md" />
              <div className="skeleton h-9 w-28 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
