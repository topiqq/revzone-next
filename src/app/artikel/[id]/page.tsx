import { supabase } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchSidebar from "@/components/SearchSidebar";
import TrendingWidget from "@/components/TrendingWidget";
import ViewTracker from "@/components/ViewTracker";
import Link from "next/link";
import { formatDate, getImageUrl, stripHtml, truncate, readingTime } from "@/lib/utils";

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
    .select("id, judul, gambar, hari_tanggal, isi_artikel, kategori:kategori_artikel(nama_kategori)")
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
              Dipublikasikan oleh{" "}
              <Link href={`/penulis/${artikel.penulis?.id}`} className="font-semibold text-[var(--color-text-secondary)] no-underline hover:text-[var(--color-primary)] transition-colors">
                {artikel.penulis?.nama_lengkap || "N/A"}
              </Link>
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
                <div className="space-y-3">
                  {relatedArticles.map((related) => (
                    <Link key={related.id} href={`/artikel/${related.id}`} className="flex gap-3 items-start no-underline group">
                      <div className="w-16 h-12 rounded-[6px] shrink-0 overflow-hidden bg-gradient-to-br from-[#2b2f33] to-[#0e1012] flex items-center justify-center text-[var(--color-text-muted)]">
                        {related.gambar ? (
                          <img src={getImageUrl(related.gambar) || ""} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-display font-semibold text-sm text-[var(--color-text-primary)] leading-snug line-clamp-2 group-hover:text-[var(--color-primary)] transition-colors">{related.judul}</h4>
                        <span className="text-[10px] font-display text-[var(--color-text-muted)] uppercase tracking-wider mt-1 block">{formatDate(related.hari_tanggal)}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-[var(--color-text-muted)]">Tidak ada artikel terkait.</p>
              )}
            </div>

            <TrendingWidget />
          </div>
        </div>

        {/* Related articles bottom section */}
        {relatedArticles && relatedArticles.length > 1 && (
          <section className="mt-12 max-w-6xl mx-auto px-4">
            <div className="border-t border-[var(--color-divider)] pt-10">
              <h2 className="font-display font-bold text-2xl text-[var(--color-text-primary)] mb-8 tracking-wide">Artikel Terkait Lainnya</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedArticles.slice(0, 4).map((related) => (
                  <Link key={related.id} href={`/artikel/${related.id}`} className="bg-[var(--color-hero-bg)] border border-[var(--color-border)] rounded-[10px] overflow-hidden no-underline group hover:-translate-y-1.5 transition-all duration-300 hover:border-[var(--color-primary)]/35">
                    <div className="h-[140px] bg-gradient-to-br from-[#2b2f33] to-[#0e1012] overflow-hidden">
                      {related.gambar ? (
                        <img src={getImageUrl(related.gambar) || ""} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[var(--color-text-muted)]">
                          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <span className="font-display font-bold text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
                        {Array.isArray(related.kategori) ? related.kategori[0]?.nama_kategori : (related.kategori as { nama_kategori: string } | null)?.nama_kategori || "Editorial"}
                      </span>
                      <h3 className="font-display font-semibold text-sm text-white mt-1.5 leading-snug line-clamp-2">{related.judul}</h3>
                      <span className="text-[10px] font-display text-[var(--color-text-muted)] uppercase tracking-wider mt-2 block">{formatDate(related.hari_tanggal)} · {readingTime(related.isi_artikel)} min</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

      </div>
      <ViewTracker artikelId={artikel.id} />
      <Footer />
    </>
  );
}
