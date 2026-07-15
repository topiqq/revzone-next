import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { data: profile } = await supabaseAdmin
    .from("penulis")
    .select("*")
    .eq("id_users", session.id)
    .single();

  return NextResponse.json({ profile });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { username, namaLengkap } = await req.json();

    const { data: existing } = await supabaseAdmin
      .from("penulis")
      .select("id")
      .eq("id_users", session.id)
      .single();

    let profile;
    if (existing) {
      const { data, error } = await supabaseAdmin
        .from("penulis")
        .update({ username, nama_lengkap: namaLengkap })
        .eq("id", existing.id)
        .select()
        .single();

      if (error) throw error;
      profile = data;
    } else {
      const { data, error } = await supabaseAdmin
        .from("penulis")
        .insert({ username, nama_lengkap: namaLengkap, id_users: session.id })
        .select()
        .single();

      if (error) throw error;
      profile = data;
    }

    return NextResponse.json({ success: true, profile });
  } catch {
    return NextResponse.json({ message: "Gagal menyimpan profil penulis" }, { status: 500 });
  }
}
