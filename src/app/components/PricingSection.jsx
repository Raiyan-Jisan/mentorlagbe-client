
import Link from "next/link";
import { FiCheck } from "react-icons/fi";
import UpgradeButton from "./UpgradeButton";

const PLANS = [
  {
    name: "Free Tutor",
    price: "$0",
    period: "forever",
    audience: "For getting started",
    features: [
      "Post up to 2 tuition listings",
      "Admin moderation & public listing",
      "Manage student applicants in dashboard",
      "Accept or reject applications anytime",
    ],
    ctaLabel: "Start as Tutor",
    ctaHref: "/sign-up",
    highlighted: false,
  },
  {
    name: "Pro Tutor",
    price: "$15",
    period: "one-time via Stripe",
    audience: "For active mentors",
    features: [
      "Unlimited tuition batch posts",
      "Verified Pro badge on cards & details",
      "Full CRUD and applicant workflow",
      "Lifetime upgrade with single checkout",
    ],
    ctaLabel: "Subscribe with Stripe",
    ctaHref: "/pricing",
    proRole: "tutor",
    highlighted: true,
  },
  {
    name: "Free Student",
    price: "$0",
    period: "forever",
    audience: "For every learner",
    features: [
      "Search & filter all approved tuitions",
      "Apply directly with schedule & note",
      "Track Pending, Accepted & Rejected status",
      "Cancel pending applications anytime",
    ],
    ctaLabel: "Start as Student",
    ctaHref: "/sign-up",
    highlighted: false,
  },
  {
    name: "Pro Student",
    price: "$10",
    period: "one-time via Stripe",
    audience: "For priority enrollment",
    features: [
      "Priority badge shown to tutors",
      "Stand out in competitive batches",
      "All student search & tracking tools",
      "One-time Stripe Checkout upgrade",
    ],
    ctaLabel: "Subscribe with Stripe",
    ctaHref: "/pricing",
    proRole: "student",
    highlighted: false,
  },
];

export default function PricingSection({ compact = false }) {
  return (
    <section
      id="pricing"
      className={
        compact
          ? ""
          : "border-y border-base-300 bg-base-100 py-16 sm:py-20"
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
            Simple plans for tutors and students
          </h2>

          <p className="mt-3 text-base leading-relaxed text-base-content/70">
            Start free and upgrade once with Stripe Checkout whenever you need
            unlimited tutor posts or priority student visibility.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex h-full flex-col rounded-2xl border p-6 ${
                plan.highlighted
                  ? "border-primary bg-primary/[0.04]"
                  : "border-base-300 bg-base-100"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-heading text-lg font-bold text-base-content">
                    {plan.name}
                  </h3>

                  <p className="mt-0.5 text-xs text-base-content/60">
                    {plan.audience}
                  </p>
                </div>

                {plan.highlighted && (
                  <span className="badge badge-accent badge-sm font-semibold">
                    Popular
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-heading text-3xl font-extrabold text-base-content">
                  {plan.price}
                </span>

                <span className="text-xs text-base-content/60">
                  {plan.period}
                </span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-base-content/75">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-7">
                {plan.proRole ? (
                  <UpgradeButton
                    proRole={plan.proRole}
                    label={plan.ctaLabel}
                    highlighted={plan.highlighted}
                  />
                ) : (
                  <Link
                    href={plan.ctaHref}
                    className={`btn w-full font-semibold ${
                      plan.highlighted
                        ? "btn-primary"
                        : "btn-outline border-base-300 hover:border-primary hover:bg-primary/5 hover:text-primary"
                    }`}
                  >
                    {plan.ctaLabel}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
