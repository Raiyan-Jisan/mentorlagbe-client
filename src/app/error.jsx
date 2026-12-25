"use client";

import Link from "next/link";
import { useEffect } from "react";
import { FiAlertTriangle, FiRefreshCw } from "react-icons/fi";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error("[AppError]", error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[68vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-error/10 text-error">
        <FiAlertTriangle className="h-8 w-8" />
      </div>
      <h1 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-base-content/70">
        We hit an unexpected error loading this page. Try reloading the view or
        return to the home page.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={() => reset()} className="btn btn-primary px-6 gap-2">
          <FiRefreshCw className="h-4 w-4" />
          Try again
        </button>
        <Link href="/" className="btn btn-outline border-base-300 px-6">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
