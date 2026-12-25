import { redirect } from "next/navigation";
import { getServerUser } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

export default async function TutorDashboardLayout({ children }) {
  const user = await getServerUser();
  if (!user) redirect("/sign-in");
  if (user.role !== "tutor") redirect(`/dashboard/${user.role}`);
  return children;
}
