import Link from "next/link";
import { stripHtml, truncate, formatDate, getImageUrl } from "@/lib/utils";

type ArticleCardProps = {
  id: number;
  judul: string;
  isiArtikel: string;
  gambar: string | null;
  hariTanggal: string;
  namaPenulis: string | null;
  namaKategori: string | null;
};

export default function ArticleCard({
  id,
  judul,
  isiArtikel,
  gambar,
  hariTanggal,
  namaPenulis,
  namaKategori,
}: ArticleCardProps) {
  const description = truncate(stripHtml(isiArtikel || ""), 200);

  return (
    <div className="card group hover:-translate-y-1.5 hover:shadow-lg">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--color-primary)] scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></div>
      {gambar && (
        <img
          src={getImageUrl(gambar) || ""}
          alt={judul}
          className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-105"
        />
      )}
      <div className="p-8">
        {namaKategori && (
          <span className="badge mb-4">{namaKategori}</span>
        )}
        <h2 className="font-display font-bold text-2xl text-[var(--color-text-primary)] mb-4 line-clamp-2 leading-tight tracking-wide">
          {judul}
        </h2>
        <p className="text-sm text-[var(--color-text-muted)] mb-4 flex flex-wrap gap-2 items-center font-display tracking-wide">
          Oleh <span className="font-semibold text-[var(--color-text-secondary)]">{namaPenulis || "Anonim"}</span>
          <span className="w-1 h-1 rounded-full inline-block bg-[var(--color-text-muted)]"></span>
          {hariTanggal ? formatDate(hariTanggal) : ""}
        </p>
        <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-6 line-clamp-3">
          {description}
        </p>
        <Link
          href={`/artikel/${id}`}
          className="btn-primary text-sm"
        >
          Baca Selengkapnya
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </div>
  );
}
