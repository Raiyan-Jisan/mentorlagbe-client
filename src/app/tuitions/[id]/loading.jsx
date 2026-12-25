export default function TuitionDetailsLoading() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12" aria-busy="true">
      <div className="skeleton mb-6 h-5 w-44 rounded-md" />
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-3xl border border-base-300 bg-base-100 overflow-hidden">
            <div className="skeleton aspect-[16/9] w-full rounded-none" />
            <div className="p-8 space-y-4">
              <div className="skeleton h-6 w-40 rounded-md" />
              <div className="skeleton h-9 w-3/4 rounded-lg" />
              <div className="skeleton h-20 w-full rounded-xl" />
            </div>
          </div>
        </div>
        <div className="lg:col-span-4">
          <div className="skeleton h-80 w-full rounded-2xl" />
        </div>
      </div>
    </section>
  );
}
