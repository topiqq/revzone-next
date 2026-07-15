import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";
import DashboardLayout from "@/components/DashboardLayout";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { data: user } = await supabaseAdmin
    .from("users")
    .select("theme")
    .eq("id", session.id)
    .single();

  const theme = user?.theme || "light";

  return <DashboardLayout session={session} theme={theme}>{children}</DashboardLayout>;
}
