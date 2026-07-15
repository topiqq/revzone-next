import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import { notFound } from "next/navigation";
import ArtikelForm from "../../tambah/ArtikelForm";

export default async function EditArtikelPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  const isAdmin = session?.role === "admin";
  const { id } = await params;
  const [{ data: artikel }, { data: kategoriList }, { data: penulisList }] = await Promise.all([
    supabaseAdmin.from("artikel").select("*").eq("id", parseInt(id)).single(),
    supabaseAdmin.from("kategori_artikel").select("*").order("nama_kategori", { ascending: true }),
    supabaseAdmin.from("penulis").select("*").order("nama_lengkap", { ascending: true }),
  ]);

  if (!artikel) notFound();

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
        mode="edit"
        userPenulisId={userPenulisId}
        initialData={{
          id: artikel.id,
          judul: artikel.judul,
          isiArtikel: artikel.isi_artikel,
          idKategori: artikel.id_kategori,
          idPenulis: artikel.id_penulis,
          gambar: artikel.gambar,
        }}
      />
    </div>
  );
}
