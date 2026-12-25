import Link from "next/link";
import {
  FiBookOpen,
  FiCode,
  FiCompass,
  FiCpu,
  FiGlobe,
  FiLayers,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";

const TOP_SUBJECTS = [
  { name: "Physics", desc: "HSC, O-Level & BUET", icon: FiZap },
  { name: "Mathematics", desc: "SSC & board prep", icon: FiCompass },
  { name: "Higher Math", desc: "Calculus & vectors", icon: FiTrendingUp },
  { name: "Chemistry", desc: "CAIE & organic track", icon: FiLayers },
  { name: "IELTS", desc: "Academic & General", icon: FiGlobe },
  { name: "English", desc: "Writing & literature", icon: FiBookOpen },
  { name: "ICT", desc: "HTML, C & SQL labs", icon: FiCpu },
  { name: "Programming", desc: "Python & C++ basics", icon: FiCode },
];

const TESTIMONIALS = [
  {
    quote:
      "I filtered Dhanmondi offline physics batches by fee and days per week, applied once, and joined my cohort the same week.",
    name: "Sadia Afrin",
    role: "HSC Science Student, Dhaka",
  },
  {
    quote:
      "Having every applicant's schedule and learning note organized in one table saves hours compared to scattered phone calls.",
    name: "Dr. Rafiqul Islam",
    role: "Verified Pro Tutor, Physics",
  },
  {
    quote:
      "Finding a structured online IELTS trainer with transparent monthly fees made preparing from Chattogram straightforward.",
    name: "Naimur Rahman",
    role: "University Graduate, Chattogram",
  },
];

export default function SubjectsAndStatsSection({ stats }) {
  const counters = [
    { label: "Approved Tuitions", value: stats?.approvedTuitions ?? "—" },
    { label: "Registered Tutors", value: stats?.totalTutors ?? "—" },
    { label: "Active Students", value: stats?.totalStudents ?? "—" },
    { label: "Subjects Covered", value: stats?.activeSubjects ?? "—" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 space-y-16">
      {/* Live counters strip */}
      <div className="grid grid-cols-2 gap-4 rounded-3xl border border-base-300 bg-base-100 p-6 sm:p-8 lg:grid-cols-4 lg:gap-8">
        {counters.map((counter) => (
          <div key={counter.label} className="space-y-1">
            <p className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">
              {counter.value}
            </p>
            <p className="text-sm text-base-content/70">{counter.label}</p>
          </div>
        ))}
      </div>

      {/* Popular subjects */}
      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
              Explore top subjects
            </h2>
            <p className="mt-2.5 text-base text-base-content/70">
              Jump straight into approved tuitions filtered by the subject you need.
            </p>
          </div>
          <Link
            href="/tuitions"
            className="btn btn-outline btn-sm border-base-300 px-4 font-medium self-start sm:self-auto"
          >
            All Subjects
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOP_SUBJECTS.map((subj) => {
            const Icon = subj.icon;
            return (
              <Link
                key={subj.name}
                href={`/tuitions?subject=${encodeURIComponent(subj.name)}`}
                className="group flex items-center gap-3.5 rounded-2xl border border-base-300 bg-base-100 p-4 transition-colors hover:border-primary/50 hover:bg-primary/[0.03]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-content">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-base font-bold text-base-content">
                    {subj.name}
                  </h3>
                  <p className="truncate text-xs text-base-content/65">
                    {subj.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Feedback cards */}
      <div>
        <h2 className="font-heading text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
          From students and tutors
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.name}
              className="flex h-full flex-col gap-6 rounded-2xl border border-base-300 bg-base-100 p-6"
            >
              <p className="text-sm leading-relaxed text-base-content/80">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-auto border-t border-base-200 pt-4">
                <p className="font-heading text-sm font-bold text-base-content">
                  {item.name}
                </p>
                <p className="text-xs text-base-content/60">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
