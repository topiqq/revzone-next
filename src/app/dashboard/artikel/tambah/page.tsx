import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import ArtikelForm from "./ArtikelForm";

export default async function TambahArtikelPage() {
  const session = await getSession();
  const isAdmin = session?.role === "admin";

  const { data: kategoriList } = await supabaseAdmin
    .from("kategori_artikel")
    .select("*")
    .order("nama_kategori", { ascending: true });

  const { data: penulisList } = await supabaseAdmin
    .from("penulis")
    .select("*")
    .order("nama_lengkap", { ascending: true });

  const kategoriOptions = (kategoriList || []).map((k) => ({
    id: k.id,
    namaKategori: k.nama_kategori,
  }));

  const penulisOptions = (penulisList || []).map((p) => ({
    id: p.id,
    namaLengkap: p.nama_lengkap,
  }));

  let userPenulisId: number | null = null;
  if (!isAdmin && session) {
    const { data: penulis } = await supabaseAdmin
      .from("penulis")
      .select("id")
      .eq("id_users", session.id)
      .single();
    userPenulisId = penulis?.id ?? null;
  }

  return (
    <div className="max-w-3xl mx-auto">
      <ArtikelForm
        kategoriOptions={kategoriOptions}
        penulisOptions={penulisOptions}
        mode="tambah"
        userPenulisId={userPenulisId}
      />
    </div>
  );
}
