import { Suspense } from "react";
import { fetchPublicTuitions, fetchTuitionFilters } from "@/lib/tuitions";
import BrowseTuitionsClient from "./BrowseTuitionsClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Browse Tuitions | MentorLagbe",
  description:
    "Search and filter approved online and offline tuitions by subject, class level, mode, and monthly fee.",
};

export default async function BrowseTuitionsPage({ searchParams }) {
  const sp = await searchParams;
  const query = {
    search: typeof sp?.search === "string" ? sp.search : "",
    subject: typeof sp?.subject === "string" ? sp.subject : "All",
    classLevel: typeof sp?.classLevel === "string" ? sp.classLevel : "All",
    mode: typeof sp?.mode === "string" ? sp.mode : "All",
    sort: typeof sp?.sort === "string" ? sp.sort : "newest",
    page: Math.max(1, Number.parseInt(sp?.page || "1", 10) || 1),
    limit: 6,
  };

  let initialData = {
    tuitions: [],
    pagination: {
      page: query.page,
      limit: 6,
      total: 0,
      totalPages: 1,
      hasNext: false,
      hasPrev: false,
    },
  };
  let filterOptions = null;

  try {
    const [tuitionsRes, filtersRes] = await Promise.all([
      fetchPublicTuitions(query),
      fetchTuitionFilters(),
    ]);
    initialData = tuitionsRes;
    filterOptions = filtersRes;
  } catch (error) {
    console.error("[BrowseTuitionsPage]", error?.message || error);
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-8 max-w-2xl">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
          Browse tuitions
        </h1>
        <p className="mt-2.5 text-base text-base-content/70">
          Explore approved home and online tuition batches. Search by title or
          subject, refine by class level or mode, and sort by monthly fee.
        </p>
      </div>

      <Suspense fallback={<div className="skeleton h-96 w-full rounded-2xl" />}>
        <BrowseTuitionsClient
          initialData={initialData}
          filterOptions={filterOptions}
        />
      </Suspense>
    </section>
  );
}
