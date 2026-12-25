import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiArrowLeft,
  FiCalendar,
  FiCheckCircle,
  FiLayers,
  FiMapPin,
  FiMonitor,
  FiUsers,
} from "react-icons/fi";
import { fetchTuitionDetails, formatBDT } from "@/lib/tuitions";
import Avatar from "@/app/components/Avatar";
import ApplyPanel from "./ApplyPanel";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = await params;
  try {
    const res = await fetchTuitionDetails(id);
    if (!res?.tuition) return { title: "Tuition Not Found | MentorLagbe" };
    return {
      title: `${res.tuition.title} | MentorLagbe`,
      description: res.tuition.description?.slice(0, 150),
    };
  } catch {
    return { title: "Tuition Details | MentorLagbe" };
  }
}

export default async function TuitionDetailsPage({ params }) {
  const { id } = await params;
  const details = await fetchTuitionDetails(id);

  if (!details?.tuition) {
    notFound();
  }

  const { tuition, tutor } = details;
  const isOnline = tuition.mode === "Online";
  const isVerifiedTutor = tutor?.plan === "pro" || tuition.tutorPlan === "pro";

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <Link
        href="/tuitions"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-base-content/70 hover:text-primary transition-colors"
      >
        <FiArrowLeft className="h-4 w-4" />
        Back to Browse Tuitions
      </Link>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Main details column */}
        <div className="space-y-6 lg:col-span-8">
          <div className="overflow-hidden rounded-3xl border border-base-300 bg-base-100">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-base-200">
              {tuition.bannerImage ? (
                <img
                  src={tuition.bannerImage}
                  alt={tuition.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-primary/10 font-heading text-2xl font-bold text-primary">
                  {tuition.subject}
                </div>
              )}
              <span
                className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold backdrop-blur-sm ${
                  isOnline
                    ? "bg-teal-900/85 text-teal-50"
                    : "bg-slate-900/80 text-white"
                }`}
              >
                {isOnline ? (
                  <FiMonitor className="h-3.5 w-3.5" />
                ) : (
                  <FiMapPin className="h-3.5 w-3.5" />
                )}
                {tuition.mode}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="rounded-md bg-primary/10 px-2.5 py-1 text-primary">
                    {tuition.subject}
                  </span>
                  <span className="rounded-md bg-base-200 px-2.5 py-1 text-base-content/75">
                    {tuition.classLevel}
                  </span>
                  <span className="rounded-md bg-success/12 px-2.5 py-1 text-success">
                    Approved
                  </span>
                </div>

                <h1 className="mt-4 font-heading text-2xl font-extrabold leading-tight text-base-content sm:text-4xl">
                  {tuition.title}
                </h1>
              </div>

              <div className="grid gap-3 border-y border-base-200 py-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-start gap-2.5">
                  <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs text-base-content/60">
                      {isOnline ? "Platform" : "Location"}
                    </p>
                    <p className="text-sm font-semibold text-base-content">
                      {tuition.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <FiCalendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs text-base-content/60">Schedule</p>
                    <p className="text-sm font-semibold text-base-content">
                      {tuition.daysPerWeek} days / week
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <FiLayers className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs text-base-content/60">Class Level</p>
                    <p className="text-sm font-semibold text-base-content">
                      {tuition.classLevel}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <FiUsers className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs text-base-content/60">Applicants</p>
                    <p className="text-sm font-semibold text-base-content">
                      {tuition.applicantCount ?? 0} applied
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-heading text-lg font-bold text-base-content">
                  About this tuition
                </h2>
                <p className="mt-2.5 whitespace-pre-line text-base leading-relaxed text-base-content/80">
                  {tuition.description}
                </p>
              </div>
            </div>
          </div>

          {/* Tutor profile summary */}
          <div className="rounded-2xl border border-base-300 bg-base-100 p-6">
            <h2 className="font-heading text-lg font-bold text-base-content">
              About the tutor
            </h2>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
              <Avatar src={tutor?.image} name={tutor?.name || tuition.tutorName} size="xl" />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-lg font-bold text-base-content">
                    {tutor?.name || tuition.tutorName}
                  </h3>
                  {isVerifiedTutor && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent">
                      <FiCheckCircle className="h-3.5 w-3.5" />
                      Verified Pro Tutor
                    </span>
                  )}
                </div>
                <p className="text-sm text-base-content/60">{tutor?.email}</p>
                <p className="pt-1 text-sm leading-relaxed text-base-content/75">
                  {tutor?.bio ||
                    "Experienced tutor committed to structured academic progress and clear exam preparation."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky apply column */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <ApplyPanel
              tuitionId={tuition._id}
              tuitionTitle={tuition.title}
              monthlyFeeFormatted={formatBDT(tuition.monthlyFee)}
            />
          </div>
        </aside>
      </div>
    </section>
  );
}
