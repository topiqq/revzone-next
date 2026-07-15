import { supabaseAdmin } from "@/lib/supabase";
import KategoriClient from "./KategoriClient";

export default async function KategoriPage() {
  const { data: kategoriList } = await supabaseAdmin
    .from("kategori_artikel")
    .select("*")
    .order("id", { ascending: true });

  const kategoriData = (kategoriList || []).map((k) => ({
    id: k.id,
    namaKategori: k.nama_kategori,
    keterangan: k.keterangan,
  }));

  return <KategoriClient initialData={kategoriData} />;
}
