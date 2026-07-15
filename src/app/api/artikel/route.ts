import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const kategori = searchParams.get("kategori");
  const search = searchParams.get("search");
  const page = parseInt(searchParams.get("page") || "1");
  const limit = 10;
  const offset = (page - 1) * limit;

  let query = supabaseAdmin
    .from("artikel")
    .select("*, kategori:kategori_artikel(nama_kategori), penulis(nama_lengkap)", { count: "exact" })
    .order("hari_tanggal", { ascending: false })
    .range(offset, offset + limit - 1);

  if (kategori) query = query.eq("id_kategori", parseInt(kategori));
  if (search) query = query.or(`judul.ilike.%${search}%,isi_artikel.ilike.%${search}%`);

  const { data: articles, count, error } = await query;
  if (error) return NextResponse.json({ message: error.message }, { status: 500 });

  return NextResponse.json({ articles, total: count, pages: Math.ceil((count || 0) / limit) });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const judul = formData.get("judul") as string;
    const isiArtikel = formData.get("isi_artikel") as string;
    const idKategori = parseInt(formData.get("kategori") as string);
    const idPenulis = parseInt(formData.get("penulis") as string);
    const gambar = formData.get("gambar") as File | null;

    let gambarNama: string | null = null;
    if (gambar && gambar.size > 0) {
      const ext = gambar.name.split(".").pop();
      gambarNama = `${Date.now()}.${ext}`;
      const buffer = Buffer.from(await gambar.arrayBuffer());

      const { error: uploadError } = await supabaseAdmin.storage
        .from("uploads")
        .upload(gambarNama, buffer, { contentType: gambar.type });

      if (uploadError) throw uploadError;
    }

    const { data, error } = await supabaseAdmin
      .from("artikel")
      .insert({
        hari_tanggal: new Date().toISOString(),
        judul,
        isi_artikel: isiArtikel,
        gambar: gambarNama,
        id_kategori: idKategori,
        id_penulis: idPenulis,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, artikel: data });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Gagal menambahkan artikel" },
      { status: 500 }
    );
  }
}
