import { redirect } from "next/navigation";
import { getServerUser } from "@/lib/auth-server";

export default async function StudentDashboardLayout({ children }) {
  const user = await getServerUser();
  if (!user) redirect("/sign-in");
  if (user.role !== "student") redirect(`/dashboard/${user.role}`);
  return children;
}
