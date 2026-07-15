"use client";

import Link from "next/link";
import { useState } from "react";

const STORAGE_URL = "https://auymsqbphnrqzcartodx.supabase.co/storage/v1/object/public/uploads";

function getImageUrl(filename: string | null): string | null {
  if (!filename) return null;
  return `${STORAGE_URL}/${filename}`;
}

type Article = {
  id: number;
  judul: string;
  gambar: string | null;
  hariTanggal: string;
  formattedDate: string;
  kategori: { namaKategori: string } | null;
  penulis: { namaLengkap: string } | null;
};

type DetailArticle = {
  id: number;
  judul: string;
  isi_artikel: string;
  gambar: string | null;
  hari_tanggal: string;
  kategori: { id: number; nama_kategori: string } | null;
  penulis: { id: number; nama_lengkap: string; username: string } | null;
};

export default function ArtikelClient({
  articles,
  totalPages,
  currentPage,
  isAdmin,
}: {
  articles: Article[];
  totalPages: number;
  currentPage: number;
  isAdmin: boolean;
}) {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteTitle, setDeleteTitle] = useState("");
  const [detailArticle, setDetailArticle] = useState<DetailArticle | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await fetch(`/api/artikel/${deleteId}`, { method: "DELETE" });
      if (res.ok) {
        window.location.reload();
      }
    } catch {
      alert("Gagal menghapus artikel");
    }
  };

  const openDetail = async (id: number) => {
    setDetailLoading(true);
    try {
      const res = await fetch(`/api/artikel/${id}`);
      if (res.ok) {
        const data = await res.json();
        setDetailArticle(data.article);
      }
    } catch {
      alert("Gagal memuat detail artikel");
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <>
      <div className="card shadow-sm">
        <div className="px-8 py-5 border-b border-[var(--color-divider)] bg-[var(--color-surface-soft)]">
          <h3 className="font-display font-bold text-lg text-[var(--color-text-primary)] tracking-wide">Daftar Artikel</h3>
          <p className="text-sm text-[var(--color-text-muted)] mt-1 font-display tracking-wide">{isAdmin ? "Semua artikel yang telah dipublikasikan di website" : "Artikel yang telah Anda buat"}</p>
        </div>

        {articles.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--color-surface-soft)] text-[var(--color-text-secondary)] text-xs uppercase tracking-wider font-display">
                  <th className="text-left px-6 py-4 font-bold">No</th>
                  <th className="text-left px-6 py-4 font-bold">Gambar</th>
                  <th className="text-left px-6 py-4 font-bold">Judul</th>
                  <th className="text-left px-6 py-4 font-bold">Kategori</th>
                  {isAdmin && <th className="text-left px-6 py-4 font-bold">Penulis</th>}
                  <th className="text-left px-6 py-4 font-bold">Tanggal</th>
                  <th className="text-left px-6 py-4 font-bold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((article, index) => (
                  <tr key={article.id} className="border-b border-[var(--color-divider)] hover:bg-[var(--color-surface-soft)] transition-colors">
                    <td className="px-6 py-4 font-display text-[var(--color-text-muted)]">{index + 1 + (currentPage - 1) * 10}</td>
                    <td className="px-6 py-4">
                      {article.gambar ? (
                        <img src={getImageUrl(article.gambar) || ""} alt={article.judul} className="w-12 h-12 rounded-[10px] object-cover border border-[var(--color-border)]" />
                      ) : (
                        <div className="w-12 h-12 rounded-[10px] bg-[var(--color-surface-soft)] flex items-center justify-center text-[var(--color-text-muted)]">
                          <i className="bi bi-image"></i>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-[var(--color-text-primary)] max-w-[250px] truncate font-display tracking-wide" title={article.judul}>
                        {article.judul}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="badge text-xs px-3 py-1">
                        {article.kategori?.namaKategori || "N/A"}
                      </span>
                    </td>
                    {isAdmin && (
                      <td className="px-6 py-4 text-[var(--color-text-secondary)] font-display">{article.penulis?.namaLengkap || "N/A"}</td>
                    )}
                    <td className="px-6 py-4 text-[var(--color-text-muted)] text-xs font-display">{article.formattedDate}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => openDetail(article.id)} className="bg-[var(--color-info)] text-white px-3 py-1.5 rounded-[8px] text-xs font-display font-bold border-none cursor-pointer flex items-center gap-1 transition-all hover:-translate-y-px hover:shadow-md tracking-wide">
                          <i className="bi bi-eye"></i> Detail
                        </button>
                        <Link href={`/dashboard/artikel/${article.id}/edit`} className="bg-[var(--color-success)] text-white px-3 py-1.5 rounded-[8px] text-xs font-display font-bold no-underline flex items-center gap-1 transition-all hover:-translate-y-px hover:shadow-md tracking-wide">
                          <i className="bi bi-pencil"></i> Edit
                        </Link>
                        {isAdmin && (
                          <button onClick={() => { setDeleteId(article.id); setDeleteTitle(article.judul); }} className="bg-[var(--color-error)] text-white px-3 py-1.5 rounded-[8px] text-xs font-display font-bold border-none cursor-pointer flex items-center gap-1 transition-all hover:-translate-y-px hover:shadow-md tracking-wide">
                            <i className="bi bi-trash"></i> Hapus
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-6 bg-[var(--color-surface-soft)] rounded-full flex items-center justify-center text-3xl text-[var(--color-text-muted)]">
              <i className="bi bi-file-earmark-text"></i>
            </div>
            <h3 className="font-display font-bold text-xl text-[var(--color-text-primary)] mb-2 tracking-wide">Belum Ada Artikel</h3>
            <p className="text-[var(--color-text-secondary)] mb-6 font-display tracking-wide">Mulai membuat artikel pertama Anda untuk mengisi website dengan konten menarik.</p>
            <Link href="/dashboard/artikel/tambah" className="btn-primary text-sm">
              <i className="bi bi-plus-circle"></i> Buat Artikel Pertama
            </Link>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-between items-center px-8 py-5 border-t border-[var(--color-divider)] bg-[var(--color-surface-soft)]">
            <div className="text-sm text-[var(--color-text-muted)] font-display">
              Halaman {currentPage} dari {totalPages}
            </div>
            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={`/dashboard/artikel?page=${p}`}
                  className={`font-display font-bold px-3 py-1.5 rounded-[8px] text-sm no-underline transition-all tracking-wide ${
                    p === currentPage
                      ? "btn-primary text-sm px-3 py-1.5"
                      : "btn-secondary text-sm px-3 py-1.5"
                  }`}
                >
                  {p}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {detailLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="bg-[var(--color-surface)] rounded-2xl p-8 text-center">
            <div className="animate-spin w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-[var(--color-text-secondary)] font-display">Memuat detail artikel...</p>
          </div>
        </div>
      )}

      {detailArticle && !detailLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md overflow-y-auto py-8">
          <div className="bg-[var(--color-surface)] rounded-2xl max-w-3xl w-11/12 shadow-xl border border-[var(--color-border)] my-8">
            <div className="bg-[var(--color-hero-bg)] text-[var(--color-hero-text)] px-8 py-5 rounded-t-2xl flex items-center justify-between">
              <h5 className="font-display font-bold flex items-center gap-2 text-lg tracking-wide">
                <i className="bi bi-eye"></i> Preview Artikel
              </h5>
              <button onClick={() => setDetailArticle(null)} className="bg-white/20 text-white px-3 py-1.5 rounded-[8px] border-none cursor-pointer text-sm hover:bg-white/30 transition-all font-display">
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
            <div className="p-8 max-h-[70vh] overflow-y-auto">
              {detailArticle.gambar && (
                <img src={getImageUrl(detailArticle.gambar) || ""} alt={detailArticle.judul} className="w-full h-64 object-cover rounded-[18px] mb-6 shadow-md" />
              )}
              <h2 className="font-display font-bold text-2xl text-[var(--color-text-primary)] mb-4 tracking-wide">{detailArticle.judul}</h2>
              <div className="flex flex-wrap gap-3 text-sm text-[var(--color-text-muted)] mb-6 pb-4 border-b border-[var(--color-divider)] font-display tracking-wide">
                <span><i className="bi bi-person mr-1"></i>{detailArticle.penulis?.nama_lengkap || "N/A"}</span>
                <span><i className="bi bi-tag mr-1"></i>{detailArticle.kategori?.nama_kategori || "N/A"}</span>
                <span><i className="bi bi-calendar mr-1"></i>{new Date(detailArticle.hari_tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
              </div>
              <div className="prose prose-lg max-w-none text-[var(--color-text-primary)]" dangerouslySetInnerHTML={{ __html: detailArticle.isi_artikel }} />
            </div>
            <div className="flex justify-end gap-3 px-8 py-5 border-t border-[var(--color-divider)]">
              <button onClick={() => setDetailArticle(null)} className="btn-secondary text-sm px-6 py-3">Tutup</button>
              <Link href={`/dashboard/artikel/${detailArticle.id}/edit`} className="btn-primary text-sm px-6 py-3">
                <i className="bi bi-pencil"></i> Edit Artikel
              </Link>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="bg-[var(--color-surface)] rounded-2xl max-w-md w-11/12 shadow-xl border border-[var(--color-border)]">
            <div className="bg-[var(--color-hero-bg)] text-[var(--color-hero-text)] px-8 py-5 rounded-t-2xl">
              <h5 className="font-display font-bold flex items-center gap-2 tracking-wide">
                <i className="bi bi-exclamation-triangle"></i> Konfirmasi Hapus Artikel
              </h5>
            </div>
            <div className="p-8">
              <p className="text-[var(--color-text-secondary)] mb-4 font-display">Apakah Anda yakin ingin menghapus artikel berikut?</p>
              <div className="bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 rounded-[10px] p-4 mb-4">
                <strong className="text-[var(--color-text-primary)] font-display">{deleteTitle}</strong>
              </div>
              <p className="text-sm text-[var(--color-text-muted)] font-display">Tindakan ini tidak dapat dibatalkan.</p>
            </div>
            <div className="flex justify-end gap-3 px-8 py-5 border-t border-[var(--color-divider)]">
              <button onClick={() => setDeleteId(null)} className="btn-secondary text-sm px-6 py-3">Batal</button>
              <button onClick={handleDelete} className="btn-danger text-sm px-6 py-3">
                <i className="bi bi-trash"></i> Hapus Artikel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
