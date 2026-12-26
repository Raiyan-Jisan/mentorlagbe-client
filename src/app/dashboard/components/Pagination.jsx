"use client";

import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) return null;

  const { page, totalPages, total, limit } = pagination;
  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-base-300 px-4 py-3 sm:flex-row">
      <p className="text-xs text-base-content/65">
        Showing {from}-{to} of {total}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="btn btn-outline btn-sm"
          disabled={!pagination.hasPrev}
          onClick={() => onPageChange(page - 1)}
        >
          <FiChevronLeft /> Prev
        </button>
        <span className="text-sm font-medium">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          disabled={!pagination.hasNext}
          onClick={() => onPageChange(page + 1)}
        >
          Next <FiChevronRight />
        </button>
      </div>
    </div>
  );
}