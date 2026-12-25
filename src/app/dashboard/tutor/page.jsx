import { getServerUser } from "@/lib/auth-server";
import AuthVerifyCard from "../components/AuthVerifyCard";

export default async function TutorDashboardPage() {
  const user = await getServerUser();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
          Welcome, {user?.name || "Tutor"}
        </h1>
        <p className="mt-1 text-sm text-base-content/70">
          Your tutor dashboard overview. Tuition posting, management, and
          applicant tracking arrive in Stages 3–4.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Tuitions Posted", value: "0" },
          { label: "Active / Approved", value: "0" },
          { label: "Applicants Received", value: "0" },
          {
            label: "Current Plan",
            value: user?.plan === "pro" ? "Pro" : "Free (2 max)",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-base-300 bg-base-100 p-5"
          >
            <p className="text-sm text-base-content/65">{stat.label}</p>
            <p className="mt-2 font-heading text-2xl font-extrabold text-base-content">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <AuthVerifyCard expectedRole="tutor" />
    </div>
  );
}
