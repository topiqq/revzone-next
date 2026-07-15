import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { getSession, hashPassword } from "@/lib/auth";

export async function GET() {
  const { data: users, error } = await supabaseAdmin
    .from("users")
    .select("id, email, role")
    .order("id", { ascending: true });

  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json({ users });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { email, password, role } = await req.json();

    const { data: existing } = await supabaseAdmin
      .from("users")
      .select("id")
      .eq("email", email)
      .single();

    if (existing) {
      return NextResponse.json({ message: "Email sudah digunakan" }, { status: 400 });
    }

    const hashedPassword = await hashPassword(password);

    const { data, error } = await supabaseAdmin
      .from("users")
      .insert({ email, password: hashedPassword, role: role || "user" })
      .select("id, email, role")
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, user: data });
  } catch {
    return NextResponse.json({ message: "Gagal menambah user" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, email, password, role } = await req.json();

    const updateData: Record<string, string> = {};
    if (email) updateData.email = email;
    if (role) updateData.role = role;
    if (password) updateData.password = await hashPassword(password);

    const { data, error } = await supabaseAdmin
      .from("users")
      .update(updateData)
      .eq("id", id)
      .select("id, email, role")
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, user: data });
  } catch {
    return NextResponse.json({ message: "Gagal mengupdate user" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await req.json();
    const { error } = await supabaseAdmin.from("users").delete().eq("id", id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ message: "Gagal menghapus user" }, { status: 500 });
  }
}
