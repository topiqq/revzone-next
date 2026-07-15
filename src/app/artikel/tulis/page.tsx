import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArtikelForm from "@/app/dashboard/artikel/tambah/ArtikelForm";

export default async function TulisArtikelPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const isAdmin = session.role === "admin";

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
    <>
      <Navbar session={session} />
      <div className="max-w-4xl mx-auto px-8 py-8">
        <ArtikelForm
          kategoriOptions={kategoriOptions}
          penulisOptions={penulisOptions}
          mode="tambah"
          userPenulisId={userPenulisId}
        />
      </div>
      <Footer />
    </>
  );
}
