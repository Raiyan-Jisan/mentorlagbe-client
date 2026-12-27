
import Link from "next/link";
import { fetchPlatformStats, fetchPublicTuitions } from "@/lib/tuitions";

import HeroSection from "./components/HeroSection";
import TuitionCard from "./components/TuitionCard";
import PricingSection from "./components/PricingSection";
import HowItWorksSection from "./components/HowItWorksSection";
import SubjectsAndStatsSection from "./components/SubjectsAndStatsSection";
import Reveal from "./components/Reveal";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let featured = [];
  let stats = null;

  try {
    const [tuitionsRes, statsRes] = await Promise.all([
      fetchPublicTuitions({ limit: 6, sort: "newest" }),
      fetchPlatformStats(),
    ]);

    featured = tuitionsRes?.tuitions || [];
    stats = statsRes;
  } catch (error) {
    console.error(
      "[HomePage] Failed loading public data:",
      error?.message || error
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Tuitions */}
      <Reveal delay={0}>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
                Featured tuitions
              </h2>

              <p className="mt-2.5 text-base text-base-content/70">
                Latest admin-approved home and online batches ready for applications.
              </p>
            </div>

            <Link
              href="/tuitions"
              className="btn btn-primary btn-sm px-5 font-semibold self-start sm:self-auto"
            >
              View All Tuitions
            </Link>
          </div>

          {featured.length > 0 ? (
            <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((tuition) => (
                <TuitionCard
                  key={tuition._id}
                  tuition={tuition}
                />
              ))}
            </div>
          ) : (
            <div className="mt-9 rounded-2xl border border-base-300 bg-base-100 p-10 text-center">
              <p className="font-heading text-lg font-bold text-base-content">
                No approved tuitions are live right now
              </p>

              <p className="mt-2 text-sm text-base-content/65">
                Check back shortly or browse the full directory once tutors publish batches.
              </p>
            </div>
          )}
        </section>
      </Reveal>

      {/* Pricing Section */}
      <Reveal delay={100}>
        <PricingSection />
      </Reveal>

      {/* How It Works Section */}
      <Reveal delay={200}>
        <HowItWorksSection />
      </Reveal>

      {/* Subjects and Stats Section */}
      <Reveal delay={300}>
        <SubjectsAndStatsSection stats={stats} />
      </Reveal>
    </div>
  );
}
