import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";

export async function GET() {
  const { data: kategori, error } = await supabaseAdmin
    .from("kategori_artikel")
    .select("*")
    .order("id", { ascending: true });

  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json({ kategori });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { namaKategori, keterangan } = await req.json();
    const { data, error } = await supabaseAdmin
      .from("kategori_artikel")
      .insert({ nama_kategori: namaKategori, keterangan })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, kategori: data });
  } catch {
    return NextResponse.json({ message: "Gagal menambah kategori" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, namaKategori, keterangan } = await req.json();
    const { data, error } = await supabaseAdmin
      .from("kategori_artikel")
      .update({ nama_kategori: namaKategori, keterangan })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, kategori: data });
  } catch {
    return NextResponse.json({ message: "Gagal mengupdate kategori" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await req.json();
    const { error } = await supabaseAdmin.from("kategori_artikel").delete().eq("id", id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ message: "Gagal menghapus kategori" }, { status: 500 });
  }
}
