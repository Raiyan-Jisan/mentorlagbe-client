export default function TuitionsLoading() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14" aria-busy="true">
      <div className="mb-8 space-y-3">
        <div className="skeleton h-9 w-64 rounded-lg" />
        <div className="skeleton h-4 w-96 max-w-full rounded-md" />
      </div>
      <div className="mb-8 rounded-2xl border border-base-300 bg-base-100 p-6 space-y-4">
        <div className="skeleton h-11 w-full rounded-lg" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="skeleton h-10 w-full rounded-lg" />
          ))}
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="rounded-2xl border border-base-300 bg-base-100 p-4 space-y-3">
            <div className="skeleton aspect-[16/10] w-full rounded-xl" />
            <div className="skeleton h-4 w-1/2 rounded-md" />
            <div className="skeleton h-5 w-4/5 rounded-md" />
            <div className="skeleton h-4 w-2/3 rounded-md" />
          </div>
        ))}
      </div>
    </section>
  );
}
