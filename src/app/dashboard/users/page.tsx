import { supabaseAdmin } from "@/lib/supabase";
import UsersClient from "./UsersClient";

export default async function UsersPage() {
  const { data: userList } = await supabaseAdmin
    .from("users")
    .select("id, email, role")
    .order("id", { ascending: true });

  return <UsersClient initialData={userList || []} />;
}
