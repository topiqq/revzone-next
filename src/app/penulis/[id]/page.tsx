import { getSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { stripHtml, truncate, formatDate, getImageUrl, readingTime } from "@/lib/utils";

export default async function PenulisProfilPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();

  const { data: penulis, error } = await supabase
    .from("penulis")
    .select("*")
    .eq("id", parseInt(id))
    .single();

  if (error || !penulis) notFound();

  const { data: artikelList, count } = await supabase
    .from("artikel")
    .select("*, kategori:kategori_artikel(nama_kategori)", { count: "exact" })
    .eq("id_penulis", penulis.id)
    .order("hari_tanggal", { ascending: false });

  return (
    <>
      <Navbar session={session} />
      <div className="max-w-[1200px] mx-auto px-8 py-12">
        <div className="card p-8 md:p-12 mb-10">
          <div className="flex items-start gap-6 flex-wrap">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#2b2f33] to-[#0e1012] flex items-center justify-center text-4xl font-display font-bold text-[var(--color-primary)] shrink-0 overflow-hidden">
              {penulis.avatar ? (
                <img src={getImageUrl(penulis.avatar) || ""} alt={penulis.nama_lengkap} className="w-full h-full object-cover" />
              ) : (
                penulis.nama_lengkap.charAt(0).toUpperCase()
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="font-display font-bold text-3xl text-[var(--color-text-primary)] tracking-wide">{penulis.nama_lengkap}</h1>
              <p className="text-sm text-[var(--color-text-muted)] font-display mt-1">@{penulis.username}</p>
              {penulis.bio && <p className="text-[var(--color-text-secondary)] mt-4 max-w-[600px] leading-relaxed">{penulis.bio}</p>}
              <div className="flex items-center gap-6 mt-5">
                <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] font-display">
                  <i className="bi bi-file-earmark-text"></i> {count || 0} Artikel
                </div>
              </div>
            </div>
          </div>
        </div>

        <h2 className="font-display font-bold text-2xl text-[var(--color-text-primary)] mb-6 tracking-wide">Artikel</h2>

        {artikelList && artikelList.length > 0 ? (
          <div className="space-y-4">
            {artikelList.map((a) => (
              <Link key={a.id} href={`/artikel/${a.id}`} className="card p-6 flex items-center justify-between gap-6 no-underline group hover:-translate-y-0.5 transition-all duration-200 hover:border-[var(--color-primary)]/35">
                <div className="min-w-0">
                  <span className="text-[10px] font-display font-bold uppercase tracking-widest text-[var(--color-primary)]">{a.kategori?.nama_kategori || "Editorial"}</span>
                  <h3 className="font-display font-semibold text-lg text-[var(--color-text-primary)] mt-1 leading-tight group-hover:text-[var(--color-primary)] transition-colors">{a.judul}</h3>
                  <p className="text-sm text-[var(--color-text-muted)] mt-1.5 line-clamp-1">{truncate(stripHtml(a.isi_artikel || ""), 150)}</p>
                  <span className="text-[10px] font-display text-[var(--color-text-muted)] uppercase tracking-wider mt-2 block">{formatDate(a.hari_tanggal)} · {readingTime(a.isi_artikel)} min read</span>
                </div>
                {a.gambar && (
                  <div className="w-20 h-20 rounded-[10px] shrink-0 overflow-hidden bg-[var(--color-surface-soft)]">
                    <img src={getImageUrl(a.gambar) || ""} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-[var(--color-text-muted)] font-display">Penulis belum memiliki artikel.</div>
        )}
      </div>
      <Footer />
    </>
  );
}
