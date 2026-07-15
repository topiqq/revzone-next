"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Category = {
  id: number;
  namaKategori: string;
};

export default function SearchSidebar({
  categories,
  currentSearch,
  currentCategory,
}: {
  categories: Category[];
  currentSearch?: string;
  currentCategory?: string;
}) {
  const [search, setSearch] = useState(currentSearch || "");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    const qs = params.toString();
    router.push(qs ? `/?${qs}` : "/");
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="card p-8">
        <h3 className="font-display font-bold text-xl mb-6 tracking-wide text-[var(--color-text-primary)]">
          Cari Artikel
        </h3>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            name="search"
            placeholder="Cari judul artikel..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-3.5 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] transition-all focus:outline-none focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] focus:bg-[var(--color-surface)] placeholder:text-[var(--color-text-muted)]"
          />
          <button type="submit" className="bg-[var(--color-button-primary-bg)] text-[var(--color-button-primary-text)] border-none px-5 rounded-[10px] cursor-pointer transition-all hover:bg-[var(--color-accent)] font-display font-bold text-sm">
            <i className="bi bi-search"></i>
          </button>
        </form>
      </div>

      <div className="card p-8">
        <h3 className="font-display font-bold text-xl mb-6 tracking-wide text-[var(--color-text-primary)]">
          Kategori
        </h3>
        {categories.length > 0 ? (
          <ul className="list-none">
            {categories.map((cat) => (
              <li key={cat.id} className="mb-2">
                <Link
                  href={`/?category=${cat.id}`}
                  className={`font-display font-semibold text-sm tracking-wide no-underline px-4 py-2.5 rounded-[10px] block transition-all duration-200 ${
                    currentCategory === String(cat.id)
                      ? "bg-[var(--color-primary)] text-[var(--color-dark)]"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text-primary)]"
                  }`}
                >
                  {cat.namaKategori}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[var(--color-text-muted)] text-sm">Belum ada kategori.</p>
        )}
      </div>

      <div className="card p-8">
        <h3 className="font-display font-bold text-xl mb-6 tracking-wide text-[var(--color-text-primary)]">
          Tentang RevZone
        </h3>
        <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
          Selamat datang di RevZone! Sumber terpercaya Anda untuk artikel, ulasan, dan berita terbaru seputar dunia otomotif.
        </p>
        <p className="mt-5">
          <Link
            href="/tentang-kami"
            className="btn-primary text-sm"
          >
            Pelajari Lebih Lanjut
          </Link>
        </p>
      </div>
    </div>
  );
}
