const STEPS = [
  {
    step: "1",
    title: "Create your role account",
    description:
      "Sign up as a Student or Tutor in under a minute. Every new account starts safely on the Free plan.",
  },
  {
    step: "2",
    title: "Tutors post, admins approve",
    description:
      "Tutors submit subject, schedule, fee, and banner details. Listings go live publicly only after admin approval.",
  },
  {
    step: "3",
    title: "Filter and apply directly",
    description:
      "Students search by title or subject, filter by class level and mode, and submit a tailored booking request.",
  },
  {
    step: "4",
    title: "Review, accept, and learn",
    description:
      "Tutors accept or reject applicants right from their dashboard. Both sides track status updates in real time.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
      <div className="max-w-2xl">
        <h2 className="font-heading text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
          How MentorLagbe works
        </h2>
        <p className="mt-3 text-base leading-relaxed text-base-content/70">
          Four clear steps from account registration to an active home or online tuition batch.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((item) => (
          <div
            key={item.step}
            className="flex h-full flex-col rounded-2xl border border-base-300 bg-base-100 p-6"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-content font-heading text-base font-extrabold">
              {item.step}
            </span>
            <h3 className="mt-5 font-heading text-lg font-bold text-base-content">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-base-content/70">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
