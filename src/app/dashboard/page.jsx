import { redirect } from "next/navigation";
import { getServerUser } from "@/lib/auth-server";

export const dynamic = "force-dynamic";

export default async function DashboardIndexPage() {
  const user = await getServerUser();

  if (!user) {
    redirect("/sign-in");
  }

  redirect(`/dashboard/${user.role || "student"}`);
}
