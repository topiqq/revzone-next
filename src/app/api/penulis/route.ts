import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";

export async function GET() {
  const { data: penulis, error } = await supabaseAdmin
    .from("penulis")
    .select("*")
    .order("id", { ascending: true });

  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json({ penulis });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { username, namaLengkap, bio, avatar } = await req.json();

    const { data: existing } = await supabaseAdmin
      .from("penulis")
      .select("id")
      .eq("username", username)
      .single();

    if (existing) {
      return NextResponse.json({ message: "Username sudah digunakan" }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from("penulis")
      .insert({ username, nama_lengkap: namaLengkap, bio: bio || null, avatar: avatar || null, id_users: session.id })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, penulis: data });
  } catch {
    return NextResponse.json({ message: "Gagal menambah penulis" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, username, namaLengkap, bio, avatar } = await req.json();
    const { data, error } = await supabaseAdmin
      .from("penulis")
      .update({ username, nama_lengkap: namaLengkap, bio: bio || null, avatar: avatar || null })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, penulis: data });
  } catch {
    return NextResponse.json({ message: "Gagal mengupdate penulis" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await req.json();
    const { error } = await supabaseAdmin.from("penulis").delete().eq("id", id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ message: "Gagal menghapus penulis" }, { status: 500 });
  }
}
