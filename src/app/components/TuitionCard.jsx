import Link from "next/link";
import { FiCheckCircle, FiMapPin, FiMonitor, FiCalendar } from "react-icons/fi";
import { formatBDT } from "@/lib/tuitions";
import Avatar from "./Avatar";

export default function TuitionCard({ tuition }) {
  const isOnline = tuition.mode === "Online";
  const isVerifiedTutor = tuition.tutorPlan === "pro";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 transition-colors hover:border-primary/45">
      {/* Uniform aspect-ratio banner */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-base-200">
        {tuition.bannerImage ? (
          <img
            src={tuition.bannerImage}
            alt={tuition.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-primary/8 font-heading text-lg font-bold text-primary/60">
            {tuition.subject}
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold backdrop-blur-sm ${
              isOnline
                ? "bg-teal-900/85 text-teal-50"
                : "bg-slate-900/80 text-white"
            }`}
          >
            {isOnline ? (
              <FiMonitor className="h-3 w-3" />
            ) : (
              <FiMapPin className="h-3 w-3" />
            )}
            {tuition.mode}
          </span>
        </div>
      </div>

      {/* Equal-height content body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-md bg-primary/10 px-2 py-0.5 text-primary">
            {tuition.subject}
          </span>
          <span className="rounded-md bg-base-200 px-2 py-0.5 text-base-content/75">
            {tuition.classLevel}
          </span>
        </div>

        <h3 className="mt-3 line-clamp-2 min-h-[2.85rem] font-heading text-lg font-bold leading-snug text-base-content">
          {tuition.title}
        </h3>

        <div className="mt-3 flex items-center gap-3 text-xs text-base-content/65">
          <span className="inline-flex min-w-0 items-center gap-1 truncate">
            <FiMapPin className="h-3.5 w-3.5 shrink-0 text-base-content/50" />
            <span className="truncate">{tuition.location}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1">
            <FiCalendar className="h-3.5 w-3.5 text-base-content/50" />
            {tuition.daysPerWeek}d/wk
          </span>
        </div>

        {/* Tutor row */}
        <div className="mt-4 flex items-center gap-2.5 border-t border-base-200 pt-3.5">
          <Avatar src={tuition.tutorImage} name={tuition.tutorName} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-sm font-semibold text-base-content">
                {tuition.tutorName || "Tutor"}
              </p>
              {isVerifiedTutor && (
                <FiCheckCircle
                  className="h-3.5 w-3.5 shrink-0 text-accent"
                  title="Verified Pro Tutor"
                  aria-label="Verified Pro Tutor"
                />
              )}
            </div>
            <p className="text-[11px] text-base-content/60">
              {isVerifiedTutor ? "Verified Pro Tutor" : "Tutor"}
            </p>
          </div>
        </div>

        {/* Price & CTA locked to bottom */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div>
            <p className="font-heading text-xl font-extrabold text-primary leading-none">
              {formatBDT(tuition.monthlyFee)}
            </p>
            <p className="mt-0.5 text-[11px] text-base-content/60">per month</p>
          </div>
          <Link
            href={`/tuitions/${tuition._id}`}
            className="btn btn-primary btn-sm px-4 font-semibold"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
