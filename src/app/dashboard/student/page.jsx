import { getServerUser } from "@/lib/auth-server";
import AuthVerifyCard from "../components/AuthVerifyCard";

export default async function StudentDashboardPage() {
  const user = await getServerUser();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-base-content sm:text-3xl">
          Welcome, {user?.name || "Student"}
        </h1>
        <p className="mt-1 text-sm text-base-content/70">
          Your student dashboard overview. Tuition applications and saved stats
          will connect here in Stage 4.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Applied Tuitions", value: "0" },
          { label: "Accepted", value: "0" },
          { label: "Pending", value: "0" },
          {
            label: "Current Plan",
            value: user?.plan === "pro" ? "Pro" : "Free",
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

      <AuthVerifyCard expectedRole="student" />
    </div>
  );
}
