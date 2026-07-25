import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";

export async function GET() {
  const { data: reviews, error } = await supabaseAdmin
    .from("reviews")
    .select("*, penulis:nama_lengkap(id, nama_lengkap)")
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json({ reviews });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { namaMobil, spesifikasi, skor, verdict, gambar } = await req.json();
    const { data, error } = await supabaseAdmin
      .from("reviews")
      .insert({ nama_mobil: namaMobil, spesifikasi, skor, verdict, gambar })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, review: data });
  } catch {
    return NextResponse.json({ message: "Gagal menambah review" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, namaMobil, spesifikasi, skor, verdict, gambar } = await req.json();
    const { data, error } = await supabaseAdmin
      .from("reviews")
      .update({ nama_mobil: namaMobil, spesifikasi, skor, verdict, gambar })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ success: true, review: data });
  } catch {
    return NextResponse.json({ message: "Gagal mengupdate review" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await req.json();
    const { error } = await supabaseAdmin.from("reviews").delete().eq("id", id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ message: "Gagal menghapus review" }, { status: 500 });
  }
}
