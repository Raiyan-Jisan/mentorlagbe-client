import Link from "next/link";
import { FiBookOpen, FiShield, FiUsers } from "react-icons/fi";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <section className="rounded-3xl border border-base-300 bg-base-100 p-8 sm:p-12 lg:p-16">
        <div className="max-w-3xl">
          <h1 className="font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-base-content sm:text-5xl lg:text-6xl">
            Find your ideal tutor or mentorship batch today
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-base-content/75 sm:text-lg">
            MentorLagbe brings students and verified tutors together for subject-wise
            home and online tuitions across Bangladesh. Search approved batches,
            apply directly, and manage progress from one workspace.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/sign-up" className="btn btn-primary px-6 font-semibold">
              Get Started
            </Link>
            <Link
              href="/sign-in"
              className="btn btn-outline border-base-300 px-6 font-medium"
            >
              Sign In
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-5 border-t border-base-200 pt-10 md:grid-cols-3">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <FiBookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-heading text-base font-bold text-base-content">
                Verified tuition batches
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-base-content/70">
                Every tutor post is reviewed by an admin before it appears publicly.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
              <FiUsers className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-heading text-base font-bold text-base-content">
                Role-based dashboards
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-base-content/70">
                Dedicated workspaces for students, tutors, and platform admins.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <FiShield className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-heading text-base font-bold text-base-content">
                Secured with Better Auth &amp; JWT
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-base-content/70">
                Signed JWKS tokens protect every Express endpoint and role check.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
