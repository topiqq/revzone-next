"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import dynamic from "next/dynamic";
import { getImageUrl } from "@/lib/utils";

const Editor = dynamic(() => import("@/components/Editor"), { ssr: false });

type Option = { id: number; namaKategori?: string; namaLengkap?: string };

type Props = {
  kategoriOptions: Option[];
  penulisOptions: Option[];
  mode: "tambah" | "edit";
  initialData?: {
    id: number;
    judul: string;
    isiArtikel: string;
    idKategori: number | null;
    idPenulis: number | null;
    gambar: string | null;
  };
  userPenulisId?: number | null;
};

export default function ArtikelForm({ kategoriOptions, penulisOptions, mode, initialData, userPenulisId }: Props) {
  const router = useRouter();
  const [judul, setJudul] = useState(initialData?.judul || "");
  const [kategori, setKategori] = useState(initialData?.idKategori?.toString() || "");
  const [penulis, setPenulis] = useState(initialData?.idPenulis?.toString() || userPenulisId?.toString() || "");
  const [content, setContent] = useState(initialData?.isiArtikel || "");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(initialData?.gambar ? getImageUrl(initialData.gambar) : null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
    if (f) {
      setPreview(URL.createObjectURL(f));
    } else {
      setPreview(initialData?.gambar ? getImageUrl(initialData.gambar) : null);
    }
  };
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("judul", judul);
      formData.append("isi_artikel", content);
      formData.append("kategori", kategori);
      formData.append("penulis", penulis);
      if (file) formData.append("gambar", file);

      const url = mode === "tambah" ? "/api/artikel" : `/api/artikel/${initialData?.id}`;

      const res = await fetch(url, {
        method: mode === "tambah" ? "POST" : "PUT",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Gagal menyimpan artikel");
      }

      router.push("/dashboard/artikel");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-8 md:p-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--color-primary)]"></div>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-display font-bold text-3xl text-[var(--color-text-primary)] tracking-wide">
            {mode === "tambah" ? "Tambah Artikel Baru" : "Edit Artikel"}
          </h2>
          <p className="text-[var(--color-text-secondary)] mt-1 font-display tracking-wide">
            {mode === "tambah"
              ? "Bagikan pengetahuan Anda dengan komunitas RevZone"
              : "Perbarui konten artikel Anda"}
          </p>
        </div>
        <Link href="/dashboard/artikel" className="btn-secondary text-sm">
          <span>← Kembali</span>
        </Link>
      </div>

      {error && (
        <div className="p-4 rounded-[10px] mb-6 font-display font-bold text-sm bg-[var(--color-error)] text-white">
          <i className="bi bi-exclamation-circle mr-2"></i>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">
            <i className="bi bi-calendar3 mr-2"></i>Tanggal dan Waktu
          </label>
          <input
            type="text"
            value={new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })}
            readOnly
            className="w-full px-5 py-4 border border-[var(--color-border)] rounded-[10px] bg-[var(--color-surface-soft)] text-[var(--color-text-muted)] text-sm font-display"
          />
        </div>

        <div>
          <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">
            <i className="bi bi-pencil mr-2"></i>Judul Artikel
          </label>
          <input
            type="text"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            placeholder="Masukkan judul artikel yang menarik..."
            required
            className="w-full px-5 py-4 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none transition-all focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] font-display tracking-wide"
          />
        </div>

        <div>
          <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">
            <i className="bi bi-tags mr-2"></i>Kategori
          </label>
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            required
            className="w-full px-5 py-4 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none transition-all focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] font-display tracking-wide"
          >
            <option value="">-- Pilih Kategori --</option>
            {kategoriOptions.map((k) => (
              <option key={k.id} value={k.id}>{k.namaKategori}</option>
            ))}
          </select>
        </div>

        {!userPenulisId && (
          <div>
            <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">
              <i className="bi bi-person mr-2"></i>Penulis
            </label>
            <select
              value={penulis}
              onChange={(e) => setPenulis(e.target.value)}
              required
              className="w-full px-5 py-4 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none transition-all focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] font-display tracking-wide"
            >
              <option value="">-- Pilih Penulis --</option>
              {penulisOptions.map((p) => (
                <option key={p.id} value={p.id}>{p.namaLengkap}</option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">
            <i className="bi bi-image mr-2"></i>Gambar Artikel
          </label>
          <div className="relative">
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="gambar" />
            <label htmlFor="gambar" className="flex items-center gap-4 px-5 py-4 border-2 border-dashed border-[var(--color-border)] rounded-[10px] bg-[var(--color-surface-soft)] cursor-pointer transition-all hover:border-[var(--color-primary)] font-display tracking-wide text-[var(--color-text-secondary)]">
              {preview ? (
                <img src={preview} alt="Preview" className="w-16 h-16 object-cover rounded-[8px] shrink-0" />
              ) : (
                <i className="bi bi-cloud-upload text-2xl text-[var(--color-text-muted)]"></i>
              )}
              <div>
                <div className="font-semibold">{file ? file.name : "Pilih gambar atau drag & drop"}</div>
                <div className="text-xs text-[var(--color-text-muted)]">PNG, JPG, JPEG hingga 5MB</div>
              </div>
            </label>
          </div>
        </div>

        <div>
          <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">
            <i className="bi bi-file-text mr-2"></i>Isi Artikel
          </label>
          <Editor value={content} onChange={setContent} />
        </div>

        <div className="flex gap-4 justify-center pt-4">
          <button type="submit" disabled={loading} className="btn-primary disabled:opacity-70">
            <i className="bi bi-check-circle"></i>
            {loading ? "Menyimpan..." : mode === "tambah" ? "Publikasikan Artikel" : "Simpan Perubahan"}
          </button>
          <Link href="/dashboard/artikel" className="btn-secondary">
            <i className="bi bi-x-circle mr-2"></i>Batal
          </Link>
        </div>
      </form>
    </div>
  );
}
