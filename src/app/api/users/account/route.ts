import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { getSession, destroySession } from "@/lib/auth";

export async function DELETE() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const adminUser = await supabaseAdmin
      .from("users")
      .select("id")
      .eq("role", "admin")
      .order("id", { ascending: true })
      .limit(1)
      .single();

    if (!adminUser.data) {
      return NextResponse.json({ message: "Tidak ada admin untuk reassign" }, { status: 400 });
    }

    const { data: penulis } = await supabaseAdmin
      .from("penulis")
      .select("id")
      .eq("id_users", session.id)
      .single();

    if (penulis) {
      const { error: reassignError } = await supabaseAdmin
        .from("penulis")
        .update({ id_users: adminUser.data.id })
        .eq("id_users", session.id);

      if (reassignError) throw reassignError;
    }

    const { error } = await supabaseAdmin.from("users").delete().eq("id", session.id);
    if (error) throw error;

    await destroySession();

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ message: "Gagal menghapus akun" }, { status: 500 });
  }
}
