"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FiChevronLeft,
  FiChevronRight,
  FiRotateCcw,
  FiSearch,
  FiSliders,
} from "react-icons/fi";
import {
  CLASS_LEVELS,
  TUITION_MODES,
  TUITION_SUBJECTS,
  fetchPublicTuitions,
} from "@/lib/tuitions";
import TuitionCard from "@/app/components/TuitionCard";

const PAGE_SIZE = 6;

export default function BrowseTuitionsClient({
  initialData,
  filterOptions,
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const subjects = filterOptions?.subjects || TUITION_SUBJECTS;
  const classLevels = filterOptions?.classLevels || CLASS_LEVELS;
  const modes = filterOptions?.modes || TUITION_MODES;

  const urlSearch = searchParams.get("search") || "";
  const urlSubject = searchParams.get("subject") || "All";
  const urlClassLevel = searchParams.get("classLevel") || "All";
  const urlMode = searchParams.get("mode") || "All";
  const urlSort = searchParams.get("sort") || "newest";
  const urlPage = Math.max(1, Number.parseInt(searchParams.get("page") || "1", 10) || 1);

  const [searchInput, setSearchInput] = useState(urlSearch);
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  // Fetch from Express whenever URL query parameters change
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchPublicTuitions({
      search: urlSearch,
      subject: urlSubject,
      classLevel: urlClassLevel,
      mode: urlMode,
      sort: urlSort,
      page: urlPage,
      limit: PAGE_SIZE,
    })
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) setError(err?.message || "Could not load tuitions.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [urlSearch, urlSubject, urlClassLevel, urlMode, urlSort, urlPage]);

  const updateParams = (patch) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(patch).forEach(([key, value]) => {
      if (!value || value === "All" || (key === "page" && Number(value) === 1)) {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });
    const qs = params.toString();
    router.replace(qs ? `/tuitions?${qs}` : "/tuitions", { scroll: false });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParams({ search: searchInput.trim(), page: 1 });
  };

  const handleReset = () => {
    setSearchInput("");
    router.replace("/tuitions", { scroll: false });
  };

  const hasActiveFilters =
    Boolean(urlSearch) ||
    urlSubject !== "All" ||
    urlClassLevel !== "All" ||
    urlMode !== "All" ||
    urlSort !== "newest";

  const tuitions = data?.tuitions || [];
  const pagination = data?.pagination || {
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 1,
    hasNext: false,
    hasPrev: false,
  };

  const pageNumbers = Array.from(
    { length: pagination.totalPages },
    (_, i) => i + 1,
  );

  return (
    <div className="space-y-8">
      {/* Search and filter toolbar */}
      <div className="rounded-2xl border border-base-300 bg-base-100 p-4 sm:p-6 space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex flex-col gap-3 sm:flex-row">
          <label className="input input-bordered flex flex-1 items-center gap-2.5 bg-base-100 focus-within:border-primary">
            <FiSearch className="h-4 w-4 shrink-0 text-base-content/50" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by tuition title or subject..."
              className="grow text-sm"
            />
          </label>
          <button type="submit" className="btn btn-primary px-6 font-semibold">
            Search
          </button>
        </form>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <select
            value={urlSubject}
            onChange={(e) => updateParams({ subject: e.target.value, page: 1 })}
            className="select select-bordered w-full bg-base-100 text-sm"
            aria-label="Filter by subject"
          >
            <option value="All">All Subjects</option>
            {subjects.map((subj) => (
              <option key={subj} value={subj}>
                {subj}
              </option>
            ))}
          </select>

          <select
            value={urlClassLevel}
            onChange={(e) => updateParams({ classLevel: e.target.value, page: 1 })}
            className="select select-bordered w-full bg-base-100 text-sm"
            aria-label="Filter by class level"
          >
            <option value="All">All Class Levels</option>
            {classLevels.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>

          <select
            value={urlMode}
            onChange={(e) => updateParams({ mode: e.target.value, page: 1 })}
            className="select select-bordered w-full bg-base-100 text-sm"
            aria-label="Filter by mode"
          >
            <option value="All">All Modes</option>
            {modes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <select
            value={urlSort}
            onChange={(e) => updateParams({ sort: e.target.value, page: 1 })}
            className="select select-bordered w-full bg-base-100 text-sm"
            aria-label="Sort tuitions"
          >
            <option value="newest">Newest first</option>
            <option value="fee_asc">Fee: Low to High</option>
            <option value="fee_desc">Fee: High to Low</option>
          </select>

          <button
            type="button"
            onClick={handleReset}
            disabled={!hasActiveFilters}
            className="btn btn-outline border-base-300 gap-2 font-medium"
          >
            <FiRotateCcw className="h-4 w-4" />
            Reset Filters
          </button>
        </div>
      </div>

      {/* Results count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-base-content/70">
        <p className="inline-flex items-center gap-2">
          <FiSliders className="h-4 w-4 text-primary" />
          Showing <strong className="text-base-content">{tuitions.length}</strong> of{" "}
          <strong className="text-base-content">{pagination.total}</strong> approved tuitions
        </p>
        {pagination.totalPages > 1 && (
          <p>
            Page {pagination.page} of {pagination.totalPages}
          </p>
        )}
      </div>

      {/* Error banner */}
      {error && (
        <div className="rounded-2xl border border-error/35 bg-error/10 p-5 text-sm text-error">
          {error}
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="rounded-2xl border border-base-300 bg-base-100 p-4 space-y-3">
              <div className="skeleton aspect-[16/10] w-full rounded-xl" />
              <div className="skeleton h-4 w-1/2 rounded-md" />
              <div className="skeleton h-5 w-4/5 rounded-md" />
              <div className="skeleton h-4 w-2/3 rounded-md" />
              <div className="flex items-center justify-between pt-3">
                <div className="skeleton h-6 w-20 rounded-md" />
                <div className="skeleton h-8 w-24 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      ) : tuitions.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tuitions.map((tuition) => (
            <TuitionCard key={tuition._id} tuition={tuition} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-base-300 bg-base-100 p-12 text-center">
          <h2 className="font-heading text-xl font-bold text-base-content">
            No matching tuitions found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-base-content/70">
            Try clearing one or more filters, searching a broader subject name, or
            switching between Online and Offline modes.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="btn btn-primary btn-sm mt-5 px-5 font-semibold"
            >
              Clear All Filters
            </button>
          )}
        </div>
      )}

      {/* Server-side pagination */}
      {!loading && pagination.totalPages > 1 && (
        <nav
          className="flex flex-wrap items-center justify-center gap-2 pt-2"
          aria-label="Pagination"
        >
          <button
            type="button"
            onClick={() => updateParams({ page: pagination.page - 1 })}
            disabled={!pagination.hasPrev}
            className="btn btn-outline btn-sm border-base-300 gap-1.5"
          >
            <FiChevronLeft className="h-4 w-4" />
            Previous
          </button>

          {pageNumbers.map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => updateParams({ page: num })}
              aria-current={num === pagination.page ? "page" : undefined}
              className={`btn btn-sm min-w-9 ${
                num === pagination.page
                  ? "btn-primary font-bold"
                  : "btn-outline border-base-300 font-medium"
              }`}
            >
              {num}
            </button>
          ))}

          <button
            type="button"
            onClick={() => updateParams({ page: pagination.page + 1 })}
            disabled={!pagination.hasNext}
            className="btn btn-outline btn-sm border-base-300 gap-1.5"
          >
            Next
            <FiChevronRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
