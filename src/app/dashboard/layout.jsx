import { redirect } from "next/navigation";
import { getServerUser } from "@/lib/auth-server";
import DashboardShell from "./DashboardShell";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }) {
  const user = await getServerUser();

  if (!user) {
    redirect("/sign-in?callbackUrl=/dashboard");
  }

  return <DashboardShell user={user}>{children}</DashboardShell>;
}
