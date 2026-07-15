import { supabase } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchSidebar from "@/components/SearchSidebar";
import Link from "next/link";
import { formatDate, getImageUrl } from "@/lib/utils";

export default async function ArtikelDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();

  const { data: artikel, error } = await supabase
    .from("artikel")
    .select("*, kategori:kategori_artikel(*), penulis(*)")
    .eq("id", parseInt(id))
    .single();

  if (error || !artikel) notFound();

  const { data: relatedArticles } = await supabase
    .from("artikel")
    .select("id, judul")
    .eq("id_kategori", artikel.id_kategori)
    .neq("id", artikel.id)
    .order("hari_tanggal", { ascending: false })
    .limit(5);

  const { data: categories } = await supabase
    .from("kategori_artikel")
    .select("*")
    .order("nama_kategori", { ascending: true });

  return (
    <>
      <Navbar session={session} />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8">
          <div className="card p-8">
            <Link
              href="/"
              className="btn-secondary text-sm px-4 py-2"
            >
              <i className="bi bi-arrow-left"></i> Kembali
            </Link>

            {artikel.kategori?.nama_kategori && (
              <span className="badge mt-6">{artikel.kategori.nama_kategori}</span>
            )}

            <h1 className="font-display font-bold text-3xl md:text-4xl mt-4 mb-4 text-[var(--color-text-primary)] leading-tight tracking-wide">
              {artikel.judul}
            </h1>

            <div className="text-sm text-[var(--color-text-muted)] mb-6 pb-4 border-b border-[var(--color-divider)] font-display tracking-wide">
              Dipublikasikan oleh <span className="font-semibold text-[var(--color-text-secondary)]">{artikel.penulis?.nama_lengkap || "N/A"}</span>
              <span className="mx-2">|</span>
              {formatDate(artikel.hari_tanggal)}
            </div>

            {artikel.gambar && (
              <img
                src={getImageUrl(artikel.gambar) || ""}
                alt={artikel.judul}
                className="w-full h-auto rounded-[18px] mb-6 shadow-md"
              />
            )}

            <div
              className="prose prose-lg max-w-none text-[var(--color-text-primary)]"
              dangerouslySetInnerHTML={{ __html: artikel.isi_artikel }}
            />
          </div>

          <div className="space-y-6">
            <SearchSidebar
              categories={(categories || []).map((c) => ({
                id: c.id,
                namaKategori: c.nama_kategori,
              }))}
            />

            <div className="card p-6">
              <h3 className="font-display font-bold text-xl mb-4 tracking-wide text-[var(--color-text-primary)]">
                Artikel Terkait
              </h3>
              {relatedArticles && relatedArticles.length > 0 ? (
                <ul className="list-none">
                  {relatedArticles.map((related) => (
                    <li key={related.id} className="mb-2">
                      <Link
                        href={`/artikel/${related.id}`}
                        className="font-display font-semibold text-sm tracking-wide text-[var(--color-text-secondary)] no-underline px-3 py-2 rounded-[10px] block transition-all duration-200 hover:bg-[var(--color-primary)] hover:text-[var(--color-dark)]"
                      >
                        {related.judul}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[var(--color-text-muted)]">Tidak ada artikel terkait.</p>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
