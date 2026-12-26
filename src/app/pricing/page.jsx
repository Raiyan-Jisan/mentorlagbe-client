import PricingSection from "@/app/components/PricingSection";

export const metadata = {
  title: "Pricing & Pro Plans | MentorLagbe",
  description:
    "Compare Free and one-time Stripe Pro plans for Tutors ($15) and Students ($10) on MentorLagbe.",
};

const FAQS = [
  {
    q: "Is the Pro Plan a recurring subscription?",
    a: "No. Both Pro Tutor ($15) and Pro Student ($10) use a single one-time Stripe Checkout payment (mode: payment). Once verified, your account stays Pro permanently.",
  },
  {
    q: "What happens when a Free Tutor hits 2 posts?",
    a: "The server blocks creating a third tuition post until the account upgrades to Pro Tutor. Existing posts stay live and editable.",
  },
  {
    q: "How does the Pro Student Priority badge work?",
    a: "When tutors review applicants inside their dashboard, Pro Student applications display a Priority badge alongside their schedule and learning note.",
  },
  {
    q: "Can I upgrade right after creating an account?",
    a: "Yes. Sign in, open this page and use the upgrade button for your role. Stripe Checkout opens, and your plan is activated after the payment is verified on the server.",
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 space-y-16">
      <div className="max-w-2xl">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-base-content sm:text-5xl">
          Pricing and Pro plans
        </h1>
        <p className="mt-3 text-base leading-relaxed text-base-content/75 sm:text-lg">
          One-time Stripe Checkout upgrades tailored separately for Tutors and
          Students. No hidden monthly renewals.
        </p>
      </div>

      <PricingSection compact />

      <section className="max-w-3xl space-y-4">
        <h2 className="font-heading text-2xl font-bold text-base-content">
          Frequently asked questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-base-300 bg-base-100 p-5"
            >
              <h3 className="font-heading text-base font-bold text-base-content">
                {item.q}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-base-content/70">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
