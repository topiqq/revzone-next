import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const merek = searchParams.get("merek");

  let query = supabaseAdmin.from("specs_mobil").select("*").order("merek", { ascending: true }).order("model", { ascending: true });
  if (merek) query = query.eq("merek", merek);

  const { data: specs, error } = await query;
  if (error) return NextResponse.json({ message: error.message }, { status: 500 });
  return NextResponse.json({ specs });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const { data, error } = await supabaseAdmin.from("specs_mobil").insert({
      merek: body.merek,
      model: body.model,
      tahun: body.tahun || null,
      mesin: body.mesin || null,
      tenaga: body.tenaga || null,
      torsi: body.torsi || null,
      transmisi: body.transmisi || null,
      penggerak: body.penggerak || null,
      top_speed: body.topSpeed || null,
      akselerasi: body.akselerasi || null,
      harga: body.harga || null,
      gambar: body.gambar || null,
    }).select().single();

    if (error) throw error;
    return NextResponse.json({ success: true, spec: data });
  } catch {
    return NextResponse.json({ message: "Gagal menambah spesifikasi" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const { data, error } = await supabaseAdmin.from("specs_mobil").update({
      merek: body.merek,
      model: body.model,
      tahun: body.tahun || null,
      mesin: body.mesin || null,
      tenaga: body.tenaga || null,
      torsi: body.torsi || null,
      transmisi: body.transmisi || null,
      penggerak: body.penggerak || null,
      top_speed: body.topSpeed || null,
      akselerasi: body.akselerasi || null,
      harga: body.harga || null,
      gambar: body.gambar || null,
    }).eq("id", body.id).select().single();

    if (error) throw error;
    return NextResponse.json({ success: true, spec: data });
  } catch {
    return NextResponse.json({ message: "Gagal mengupdate spesifikasi" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  try {
    const { id } = await req.json();
    const { error } = await supabaseAdmin.from("specs_mobil").delete().eq("id", id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ message: "Gagal menghapus spesifikasi" }, { status: 500 });
  }
}
