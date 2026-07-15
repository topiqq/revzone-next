import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await getSession();

  if (session?.role === "admin") {
    const { count: artikelCount } = await supabaseAdmin
      .from("artikel")
      .select("*", { count: "exact", head: true });
    const { count: kategoriCount } = await supabaseAdmin
      .from("kategori_artikel")
      .select("*", { count: "exact", head: true });
    const { count: penulisCount } = await supabaseAdmin
      .from("penulis")
      .select("*", { count: "exact", head: true });

    return (
      <>
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl text-[var(--color-text-primary)] mb-2 tracking-wide">Dashboard</h1>
          <p className="text-[var(--color-text-secondary)]">Selamat datang kembali! Berikut adalah ringkasan aktivitas website Anda.</p>
          <nav className="mt-4">
            <ol className="flex list-none p-0 text-sm font-display tracking-wide">
              <li className="text-[var(--color-text-muted)]"><Link href="/" className="text-[var(--color-text-muted)] no-underline hover:text-[var(--color-primary)]">Home</Link></li>
              <li className="mx-2 text-[var(--color-text-muted)]">→</li>
              <li className="text-[var(--color-text-secondary)]">Dashboard</li>
            </ol>
          </nav>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Artikel" value={artikelCount || 0} href="/dashboard/artikel" linkText="Lihat semua artikel" />
          <StatCard title="Kategori Artikel" value={kategoriCount || 0} href="/dashboard/kategori" linkText="Kelola kategori" />
          <StatCard title="Total Penulis" value={penulisCount || 0} href="/dashboard/penulis" linkText="Lihat semua penulis" />
        </div>
      </>
    );
  }

  const { data: penulis } = await supabaseAdmin
    .from("penulis")
    .select("id, nama_lengkap")
    .eq("id_users", session!.id)
    .single();

  if (!penulis) {
    return (
      <>
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl text-[var(--color-text-primary)] mb-2 tracking-wide">Dashboard</h1>
          <p className="text-[var(--color-text-secondary)]">Selamat datang! Silakan lengkapi profil penulis Anda terlebih dahulu.</p>
          <nav className="mt-4">
            <ol className="flex list-none p-0 text-sm font-display tracking-wide">
              <li className="text-[var(--color-text-muted)]"><Link href="/" className="text-[var(--color-text-muted)] no-underline hover:text-[var(--color-primary)]">Home</Link></li>
              <li className="mx-2 text-[var(--color-text-muted)]">→</li>
              <li className="text-[var(--color-text-secondary)]">Dashboard</li>
            </ol>
          </nav>
        </div>
        <Link href="/dashboard/settings" className="btn-primary">
          <i className="bi bi-person-gear"></i> Lengkapi Profil Penulis
        </Link>
      </>
    );
  }

  const { count: artikelCount } = await supabaseAdmin
    .from("artikel")
    .select("*", { count: "exact", head: true })
    .eq("id_penulis", penulis.id);

  const { data: latestArticles } = await supabaseAdmin
    .from("artikel")
    .select("id, judul, hari_tanggal, gambar, kategori:kategori_artikel(nama_kategori)")
    .eq("id_penulis", penulis.id)
    .order("hari_tanggal", { ascending: false })
    .limit(5);

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl text-[var(--color-text-primary)] mb-2 tracking-wide">Dashboard Penulis</h1>
        <p className="text-[var(--color-text-secondary)]">Selamat datang, {penulis.nama_lengkap}! Berikut ringkasan aktivitas menulis Anda.</p>
        <nav className="mt-4">
          <ol className="flex list-none p-0 text-sm font-display tracking-wide">
            <li className="text-[var(--color-text-muted)]"><Link href="/" className="text-[var(--color-text-muted)] no-underline hover:text-[var(--color-primary)]">Home</Link></li>
            <li className="mx-2 text-[var(--color-text-muted)]">→</li>
            <li className="text-[var(--color-text-secondary)]">Dashboard</li>
          </ol>
        </nav>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard title="Artikel Saya" value={artikelCount || 0} href="/dashboard/artikel" linkText="Lihat semua artikel saya" />
      </div>

      <div className="card shadow-sm">
        <div className="px-8 py-5 border-b border-[var(--color-divider)] bg-[var(--color-surface-soft)] flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-lg text-[var(--color-text-primary)] tracking-wide">Artikel Terbaru Saya</h3>
            <p className="text-sm text-[var(--color-text-muted)] mt-1">5 artikel terakhir yang telah Anda publikasikan</p>
          </div>
          <Link href="/dashboard/artikel/tambah" className="btn-primary text-sm px-5 py-2.5">
            <i className="bi bi-plus-circle"></i> Buat Artikel
          </Link>
        </div>

        {latestArticles && latestArticles.length > 0 ? (
          <div>
            {latestArticles.map((article, idx) => (
              <Link
                key={article.id}
                href={`/dashboard/artikel/${article.id}/edit`}
                className="flex items-center gap-4 px-8 py-4 border-b border-[var(--color-divider)] no-underline transition-colors hover:bg-[var(--color-surface-soft)] last:border-b-0"
              >
                <span className="w-8 h-8 rounded-full bg-[var(--color-dark)] text-[var(--color-primary)] text-sm font-display font-bold flex items-center justify-center flex-shrink-0">
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-semibold text-[var(--color-text-primary)] truncate tracking-wide">{article.judul}</h4>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1 font-display tracking-wide">
                    {formatDate(article.hari_tanggal)} • {(article.kategori as { nama_kategori?: string } | null)?.nama_kategori || "N/A"}
                  </p>
                </div>
                <span className="text-[var(--color-text-muted)] flex-shrink-0">
                  <i className="bi bi-chevron-right"></i>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-[var(--color-surface-soft)] rounded-full flex items-center justify-center text-2xl text-[var(--color-text-muted)]">
              <i className="bi bi-file-earmark-text"></i>
            </div>
            <p className="text-[var(--color-text-muted)] font-display tracking-wide">Belum ada artikel. Mulai menulis sekarang!</p>
          </div>
        )}
      </div>
    </>
  );
}

function StatCard({
  title,
  value,
  href,
  linkText,
}: {
  title: string;
  value: number;
  href: string;
  linkText: string;
}) {
  return (
    <div className="card p-8 group hover:-translate-y-1 hover:shadow-lg cursor-pointer">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--color-primary)] scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></div>
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-[12px] bg-[var(--color-dark)] flex items-center justify-center text-[var(--color-primary)] text-2xl">
          <i className="bi bi-file-earmark-text"></i>
        </div>
      </div>
      <div className="font-display font-bold text-4xl text-[var(--color-text-primary)] mb-2 leading-none">{value.toLocaleString()}</div>
      <div className="text-sm text-[var(--color-text-secondary)] font-display font-semibold tracking-wide mb-4">{title}</div>
      <a href={href} className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] no-underline font-display tracking-wide transition-colors hover:text-[var(--color-primary)]">
        <span>{linkText}</span>
        <i className="bi bi-arrow-right"></i>
      </a>
    </div>
  );
}
