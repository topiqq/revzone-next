import { getSession } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";
import { redirect } from "next/navigation";
import SettingsClient from "./SettingsClient";

export default async function SettingsPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const { data: penulis } = await supabaseAdmin
    .from("penulis")
    .select("*")
    .eq("id_users", session.id)
    .single();

  const { data: user } = await supabaseAdmin
    .from("users")
    .select("theme, created_at")
    .eq("id", session.id)
    .single();

  return (
    <SettingsClient
      initialData={{
        username: penulis?.username || "",
        namaLengkap: penulis?.nama_lengkap || "",
        email: session.email,
        role: session.role,
        theme: user?.theme || "light",
        createdAt: user?.created_at || "",
      }}
    />
  );
}
