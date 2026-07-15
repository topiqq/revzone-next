import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { getSession, verifyPassword, hashPassword } from "@/lib/auth";

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { currentPassword, newPassword } = await req.json();

    const { data: user } = await supabaseAdmin
      .from("users")
      .select("password")
      .eq("id", session.id)
      .single();

    if (!user) {
      return NextResponse.json({ message: "User tidak ditemukan" }, { status: 404 });
    }

    const valid = await verifyPassword(currentPassword, user.password);
    if (!valid) {
      return NextResponse.json({ message: "Password saat ini salah" }, { status: 400 });
    }

    const hashed = await hashPassword(newPassword);
    const { error } = await supabaseAdmin
      .from("users")
      .update({ password: hashed })
      .eq("id", session.id);

    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ message: "Gagal mengganti password" }, { status: 500 });
  }
}
