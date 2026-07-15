import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import ArtikelClient from "./ArtikelClient";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export default async function ArtikelPage() {
  const session = await getSession();
  const page = 1;
  const limit = 10;

  const query = supabaseAdmin
    .from("artikel")
    .select("*, kategori:kategori_artikel(nama_kategori), penulis!inner(nama_lengkap)", { count: "exact" })
    .order("id", { ascending: false })
    .range(0, limit - 1);

  const isAdmin = session?.role === "admin";

  if (!isAdmin) {
    const { data: penulis } = await supabaseAdmin
      .from("penulis")
      .select("id")
      .eq("id_users", session!.id)
      .single();
    if (penulis) query.eq("id_penulis", penulis.id);
  }

  const { data: artikelList, count } = await query;
  const totalCount = count || 0;
  const totalPages = Math.ceil(totalCount / limit);

  const artikelData = (artikelList || []).map((a) => {
    const dateObj = a.hari_tanggal ? new Date(a.hari_tanggal.split("/").reverse().join("-")) : new Date();
    return {
      id: a.id,
      judul: a.judul,
      gambar: a.gambar,
      hariTanggal: a.hari_tanggal,
      formattedDate: formatDate(a.hari_tanggal),
      kategori: a.kategori ? { namaKategori: (a.kategori as { nama_kategori: string }).nama_kategori } : null,
      penulis: a.penulis ? { namaLengkap: (a.penulis as { nama_lengkap: string }).nama_lengkap } : null,
    };
  });

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-3xl text-[var(--color-text-primary)] mb-2 tracking-wide">Manajemen Artikel</h1>
            <p className="text-[var(--color-text-secondary)]">Kelola semua artikel yang telah dipublikasikan.</p>
          </div>
          <Link href="/dashboard/artikel/tambah" className="btn-primary text-sm">
            <i className="bi bi-plus-circle"></i> Tambah Artikel Baru
          </Link>
        </div>
        <nav className="mt-4">
          <ol className="flex list-none p-0 text-sm font-display tracking-wide">
            <li className="text-[var(--color-text-muted)]"><Link href="/dashboard" className="text-[var(--color-text-muted)] no-underline hover:text-[var(--color-primary)]">Dashboard</Link></li>
            <li className="mx-2 text-[var(--color-text-muted)]">→</li>
            <li className="text-[var(--color-text-secondary)]">Artikel</li>
          </ol>
        </nav>
      </div>
      <ArtikelClient articles={artikelData} totalPages={totalPages} currentPage={page} isAdmin={isAdmin} />
    </>
  );
}
