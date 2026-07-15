import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { data: article, error } = await supabaseAdmin
    .from("artikel")
    .select("*, kategori:kategori_artikel(*), penulis(*)")
    .eq("id", parseInt(id))
    .single();

  if (error || !article) {
    return NextResponse.json({ message: "Artikel tidak ditemukan" }, { status: 404 });
  }

  return NextResponse.json({ article });
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const formData = await req.formData();
  const judul = formData.get("judul") as string;
  const isiArtikel = formData.get("isi_artikel") as string;
  const idKategori = parseInt(formData.get("kategori") as string);
  const idPenulis = parseInt(formData.get("penulis") as string);
  const gambar = formData.get("gambar") as File | null;

  const updateData: Record<string, unknown> = {
    judul,
    isi_artikel: isiArtikel,
    id_kategori: idKategori,
    id_penulis: idPenulis,
  };

  if (gambar && gambar.size > 0) {
    const ext = gambar.name.split(".").pop();
    const gambarNama = `${Date.now()}.${ext}`;
    const buffer = Buffer.from(await gambar.arrayBuffer());

    const { error: uploadError } = await supabaseAdmin.storage
      .from("uploads")
      .upload(gambarNama, buffer, { contentType: gambar.type });

    if (uploadError) throw uploadError;
    updateData.gambar = gambarNama;
  }

  const { data, error } = await supabaseAdmin
    .from("artikel")
    .update(updateData)
    .eq("id", parseInt(id))
    .select()
    .single();

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, artikel: data });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const articleId = parseInt(id);

  const { data: artikel } = await supabaseAdmin
    .from("artikel")
    .select("gambar")
    .eq("id", articleId)
    .single();

  if (artikel?.gambar) {
    await supabaseAdmin.storage.from("uploads").remove([artikel.gambar]);
  }

  const { error } = await supabaseAdmin.from("artikel").delete().eq("id", articleId);

  if (error) return NextResponse.json({ message: error.message }, { status: 500 });

  return NextResponse.json({ success: true });
}
