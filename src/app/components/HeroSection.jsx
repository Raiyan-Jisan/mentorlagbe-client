"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiCheckCircle, FiSearch, FiShield } from "react-icons/fi";

export default function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/tuitions?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/tuitions");
    }
  };

  return (
    <section className="border-b border-base-300 bg-base-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left copy + live search */}
          <div className="lg:col-span-7">
            <h1 className="max-w-2xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-base-content sm:text-5xl lg:text-[3.4rem]">
              Find your ideal tutor or mentorship batch today
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-base-content/75 sm:text-lg">
              Browse admin-verified home and online tuitions across Bangladesh.
              Filter by subject, class level, mode, and monthly fee before you apply.
            </p>

            <form
              onSubmit={handleSearch}
              className="mt-8 flex max-w-xl flex-col gap-2.5 sm:flex-row"
              role="search"
              aria-label="Search tuitions"
            >
              <label className="input input-bordered flex h-12 flex-1 items-center gap-2.5 bg-base-100 focus-within:border-primary">
                <FiSearch className="h-4 w-4 shrink-0 text-base-content/50" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Physics, IELTS, Higher Math, Python..."
                  className="grow text-sm"
                />
              </label>
              <button
                type="submit"
                className="btn btn-primary h-12 px-7 font-semibold"
              >
                Search Tuitions
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-base-content/70">
              <span className="inline-flex items-center gap-1.5">
                <FiShield className="h-4 w-4 text-primary" />
                Admin-approved listings only
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiCheckCircle className="h-4 w-4 text-secondary" />
                Online &amp; offline batches
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/tuitions"
                className="btn btn-outline border-base-300 px-6 font-medium hover:border-primary hover:bg-primary/5 hover:text-primary"
              >
                Browse All Tuitions
              </Link>
              <Link
                href="/sign-up"
                className="btn btn-ghost px-4 font-semibold text-primary hover:bg-primary/8"
              >
                Join as Student or Tutor
              </Link>
            </div>
          </div>

          {/* Right editorial photography panel */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-base-300 bg-base-200">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85"
                  alt="Students studying together with a mentor"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-base-300 bg-base-100 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-heading text-sm font-bold text-base-content">
                      Focused cohorts across Dhaka, Chattogram &amp; Sylhet
                    </p>
                    <p className="mt-1 text-xs text-base-content/65">
                      Direct applications with real-time acceptance tracking.
                    </p>
                  </div>
                  <span className="shrink-0 rounded-xl bg-accent/15 px-3 py-1.5 font-heading text-xs font-bold text-accent">
                    Pro Ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
