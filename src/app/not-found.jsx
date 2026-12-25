import Link from "next/link";
import { FiCompass } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[68vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <FiCompass className="h-8 w-8" />
      </div>
      <p className="font-heading text-6xl font-extrabold tracking-tight text-primary">
        404
      </p>
      <h1 className="mt-3 font-heading text-2xl font-bold text-base-content sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-base-content/70">
        The route you tried to open does not exist or may have moved. Head back
        to MentorLagbe to browse tuitions or manage your dashboard.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="btn btn-primary px-6">
          Back to Home
        </Link>
        <Link href="/tuitions" className="btn btn-outline border-base-300 px-6">
          Browse Tuitions
        </Link>
      </div>
    </section>
  );
}
