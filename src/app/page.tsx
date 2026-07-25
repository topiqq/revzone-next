import { supabase, supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { stripHtml, truncate, formatDate, getImageUrl, readingTime } from "@/lib/utils";

type SearchParams = Promise<{ [key: string]: string | undefined }>;

type ArticleRow = {
  id: number;
  judul: string;
  isi_artikel: string | null;
  gambar: string | null;
  hari_tanggal: string;
  kategori: { nama_kategori: string } | null;
  penulis: { nama_lengkap: string } | null;
};

function ScoreGauge({ score }: { score: number }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative w-[110px] h-[110px]">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--color-border)" strokeWidth="7" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono-stat text-2xl leading-none text-[var(--color-text-primary)]">{(score / 10).toFixed(1)}</span>
        <span className="text-[9px] font-display tracking-widest text-[var(--color-text-muted)] uppercase mt-1">Score</span>
      </div>
    </div>
  );
}

export default async function HomePage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const session = await getSession();
  const filterCategoryId = searchParams.category || null;

  // Unfiltered latest feed — powers the hero pick and the trending rail,
  // so those always reflect the newest desk activity regardless of category filter.
  const { data: heroFeed, count: articleCount } = await supabase
    .from("artikel")
    .select("*, kategori:kategori_artikel(nama_kategori), penulis!inner(nama_lengkap)", { count: "exact" })
    .order("hari_tanggal", { ascending: false })
    .limit(8);

  const { data: categories } = await supabase
    .from("kategori_artikel")
    .select("*")
    .order("nama_kategori", { ascending: true });

  const { count: authorCount } = await supabase
    .from("penulis")
    .select("id", { count: "exact", head: true });

  // Filterable feed for the main content sections.
  let bodyQuery = supabase
    .from("artikel")
    .select("*, kategori:kategori_artikel(nama_kategori), penulis!inner(nama_lengkap)")
    .order("hari_tanggal", { ascending: false })
    .limit(9);
  if (filterCategoryId) bodyQuery = bodyQuery.eq("id_kategori", filterCategoryId);
  const { data: bodyFeed } = await bodyQuery;

  const firstArticle = heroFeed?.[0] as ArticleRow | undefined;

  const { data: trendingFeed } = await supabase
    .from("artikel")
    .select("*, kategori:kategori_artikel(nama_kategori), penulis!inner(nama_lengkap)")
    .order("views", { ascending: false })
    .limit(3);
  const trendingArticles = (trendingFeed || heroFeed?.slice(0, 3) || []) as ArticleRow[];

  // Keep the hero pick out of the body sections to avoid showing it twice
  // when no category filter is active.
  const bodyArticles = ((bodyFeed || []) as ArticleRow[]).filter((a) => a.id !== firstArticle?.id);
  const featuredNews = bodyArticles[0];
  const sideNews = bodyArticles[1];
  const gridNews = bodyArticles.slice(2, 5);
  const quickReads = bodyArticles.slice(5, 9);
  const longform = bodyArticles[1] || bodyArticles[0];

  const odometerDigits = String(articleCount ?? 0).padStart(5, "0").split("");
  const activeCategoryName = filterCategoryId
    ? categories?.find((c) => String(c.id) === filterCategoryId)?.nama_kategori
    : null;

  const { data: reviews } = await supabaseAdmin
    .from("reviews")
    .select("*")
    .order("skor", { ascending: false })
    .limit(3);

  return (
    <>
      <Navbar session={session} />

      {/* HERO */}
      <section className="bg-[var(--color-hero-bg)] text-[var(--color-hero-text)]" style={{ padding: 0 }}>
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.4fr_0.85fr] min-h-[640px]">
          {/* Hero Left */}
          <div className="relative p-12 lg:p-16 flex flex-col justify-center bg-[var(--color-hero-bg)] z-10">
            <span className="font-display font-bold text-xs tracking-[0.18em] uppercase text-[var(--color-primary)] mb-5 flex items-center gap-2">
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M0 4H10L7 0H18L10 14H0L3 8H0L0 4Z" fill="currentColor"/></svg>
              {firstArticle?.kategori ? (firstArticle.kategori as { nama_kategori: string }).nama_kategori : "Latest Feature"}
            </span>
            <h1 className="font-display font-bold text-5xl md:text-[3.4rem] leading-[1.02] text-white mb-6">
              {firstArticle ? (
                <>{firstArticle.judul}</>
              ) : (
                <>Performance,<br /><em className="not-italic text-[var(--color-primary)]">Redefined.</em></>
              )}
            </h1>
            <p className="text-sm text-[var(--color-text-muted)] max-w-[420px] mb-8 leading-relaxed">
              {firstArticle
                ? truncate(stripHtml(firstArticle.isi_artikel || ""), 150)
                : "In-depth automotive stories, expert reviews and the culture that drives us forward."}
            </p>
            {firstArticle && (
              <Link href={`/artikel/${firstArticle.id}`} className="btn-primary text-sm w-fit">
                Read Feature
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2"><line x1="0" y1="6" x2="14" y2="6"/><polyline points="9 1 14 6 9 11"/></svg>
              </Link>
            )}
          </div>

          {/* Hero Mid - Live Odometer Panel */}
          <div className="relative overflow-hidden bg-[#12140f] bg-grid-pattern">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />
            <div className="relative h-full flex flex-col justify-between p-10 lg:p-12">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-[11px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse"></span>
                  Live Newsroom Feed
                </span>
                <span className="font-mono-stat text-[11px] tracking-widest text-[var(--color-primary)]">RZ-01</span>
              </div>

              <div>
                <span className="font-display font-bold text-[11px] tracking-[0.2em] uppercase text-[var(--color-text-muted)] block mb-3">
                  Stories Published
                </span>
                <div className="flex gap-1.5">
                  {odometerDigits.map((d, i) => (
                    <span
                      key={i}
                      className="lcd-digit w-11 h-16 md:w-12 md:h-[4.5rem] rounded-md flex items-center justify-center font-bold text-2xl md:text-3xl"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 mt-8">
                  <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                    <div className="font-mono-stat text-xl text-white">{String(categories?.length ?? 0).padStart(2, "0")}</div>
                    <div className="text-[10px] font-display uppercase tracking-widest text-[var(--color-text-muted)] mt-1">Categories</div>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                    <div className="font-mono-stat text-xl text-white">{String(authorCount ?? 0).padStart(2, "0")}</div>
                    <div className="text-[10px] font-display uppercase tracking-widest text-[var(--color-text-muted)] mt-1">Contributors</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right - Trending */}
          <div className="bg-[var(--color-background)] text-[var(--color-text-primary)] p-8 lg:p-10">
            <span className="font-display font-bold text-xs tracking-[0.18em] uppercase text-[var(--color-primary)] mb-6 flex items-center gap-2">
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M0 4H10L7 0H18L10 14H0L3 8H0L0 4Z" fill="currentColor"/></svg>
              Trending
            </span>
            {trendingArticles.map((a) => (
              <Link key={a.id} href={`/artikel/${a.id}`} className="flex gap-3.5 items-start py-4 border-b border-[var(--color-divider)] first:pt-0 no-underline group">
                <div className="w-[78px] h-[58px] rounded-[6px] shrink-0 bg-gradient-to-br from-[#2b2f33] to-[#0e1012] overflow-hidden flex items-center justify-center text-[var(--color-text-muted)]">
                  {a.gambar ? (
                    <img src={getImageUrl(a.gambar) || ""} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                  )}
                </div>
                <div className="min-w-0">
                  <h4 className="font-display font-semibold text-sm text-[var(--color-text-primary)] leading-tight mb-1.5 line-clamp-2 group-hover:text-[var(--color-primary)] transition-colors">{a.judul}</h4>
                  <span className="text-[10px] font-display tracking-wider text-[var(--color-text-muted)] uppercase">
                    {a.penulis ? a.penulis.nama_lengkap : "Anonim"}
                  </span>
                </div>
              </Link>
            ))}
            <Link href="#latest-news" className="font-display font-semibold text-xs tracking-wider uppercase text-[var(--color-primary)] mt-5 inline-flex items-center gap-2">
              View All Articles
              <svg width="14" height="10" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2"><line x1="0" y1="6" x2="14" y2="6"/><polyline points="9 1 14 6 9 11"/></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORY STRIP */}
      <div className="sticky top-16 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="max-w-[1400px] mx-auto px-8 py-4 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
          <Link href="/" className={`chip-nav ${!filterCategoryId ? "active" : ""}`}>All</Link>
          {categories?.map((c) => (
            <Link key={c.id} href={`/?category=${c.id}`} className={`chip-nav ${filterCategoryId === String(c.id) ? "active" : ""}`}>
              {c.nama_kategori}
            </Link>
          ))}
        </div>
      </div>

      {/* LATEST NEWS */}
      <section id="latest-news" className="py-24 scroll-mt-32">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex justify-between items-end gap-6 flex-wrap mb-12">
            <div>
              <span className="font-display font-bold text-xs tracking-[0.18em] uppercase text-[var(--color-primary)] flex items-center gap-2 mb-3">
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M0 4H10L7 0H18L10 14H0L3 8H0L0 4Z" fill="currentColor"/></svg>
                Fresh Off The Line
              </span>
              <h2 className="font-display font-bold text-3xl text-[var(--color-text-primary)]">
                {activeCategoryName ? activeCategoryName : "Latest News"}
              </h2>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-[360px] leading-relaxed">The stories shaping the industry this week — from the track to the showroom floor.</p>
          </div>

          {bodyArticles.length > 0 ? (
            <>
              {/* Featured pair */}
              {(featuredNews || sideNews) && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-7">
                  {featuredNews && (
                    <Link
                      href={`/artikel/${featuredNews.id}`}
                      className="lg:col-span-2 relative rounded-[14px] overflow-hidden min-h-[420px] bg-gradient-to-br from-[#2b2f33] to-[#0e1012] flex items-end p-10 no-underline group"
                    >
                      {featuredNews.gambar && (
                        <img src={getImageUrl(featuredNews.gambar) || ""} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90"></div>
                      <div className="relative z-10">
                        <span className="font-display font-bold text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
                          {featuredNews.kategori?.nama_kategori || "Editorial"} · {readingTime(featuredNews.isi_artikel)} Min Read
                        </span>
                        <h3 className="font-display font-bold text-2xl text-white mt-2 mb-2.5 max-w-[480px] leading-tight group-hover:text-[var(--color-primary)] transition-colors">
                          {featuredNews.judul}
                        </h3>
                        <p className="text-sm text-[var(--color-text-muted)] max-w-[440px] leading-relaxed">
                          {truncate(stripHtml(featuredNews.isi_artikel || ""), 120)}
                        </p>
                      </div>
                    </Link>
                  )}
                  {sideNews && (
                    <Link
                      href={`/artikel/${sideNews.id}`}
                      className="relative rounded-[14px] overflow-hidden min-h-[420px] bg-gradient-to-br from-[#2b2f33] to-[#0e1012] flex items-end p-8 no-underline group"
                    >
                      {sideNews.gambar && (
                        <img src={getImageUrl(sideNews.gambar) || ""} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90"></div>
                      <div className="relative z-10">
                        <span className="font-display font-bold text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
                          {sideNews.kategori?.nama_kategori || "Editorial"}
                        </span>
                        <h3 className="font-display font-semibold text-lg text-white mt-2 leading-tight line-clamp-3 group-hover:text-[var(--color-primary)] transition-colors">
                          {sideNews.judul}
                        </h3>
                      </div>
                    </Link>
                  )}
                </div>
              )}

              {/* Regular grid */}
              {gridNews.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                  {gridNews.map((a) => (
                    <Link key={a.id} href={`/artikel/${a.id}`} className="bg-[var(--color-hero-bg)] border border-white/10 rounded-[10px] overflow-hidden no-underline group hover:-translate-y-1.5 transition-all duration-300 hover:border-[var(--color-primary)]/35">
                      <div className="h-[180px] bg-gradient-to-br from-[#2b2f33] to-[#0e1012] overflow-hidden">
                        {a.gambar ? (
                          <img src={getImageUrl(a.gambar) || ""} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[var(--color-text-muted)]">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <span className="font-display font-bold text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
                          {a.kategori?.nama_kategori || "Editorial"}
                        </span>
                        <h3 className="font-display font-semibold text-lg text-white mt-2.5 mb-3 leading-tight line-clamp-2">{a.judul}</h3>
                        <div className="flex justify-between text-[11px] font-display tracking-wider text-[var(--color-text-muted)] uppercase">
                          <span>{a.penulis?.nama_lengkap || "Anonim"}</span>
                          <span>{a.hari_tanggal ? formatDate(a.hari_tanggal) : ""}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16 text-[var(--color-text-muted)] font-display">
              {activeCategoryName ? `Belum ada artikel untuk kategori ${activeCategoryName}.` : "Belum ada artikel."}
            </div>
          )}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 bg-[var(--color-surface-soft)]">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex justify-between items-end gap-6 flex-wrap mb-12">
            <div>
              <span className="font-display font-bold text-xs tracking-[0.18em] uppercase text-[var(--color-primary)] flex items-center gap-2 mb-3">
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M0 4H10L7 0H18L10 14H0L3 8H0L0 4Z" fill="currentColor"/></svg>
                Verdicts
              </span>
              <h2 className="font-display font-bold text-3xl text-[var(--color-text-primary)]">Reviews This Month</h2>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-[360px] leading-relaxed">Every car, put through the same battery of track, road and daily-driver tests.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {(reviews && reviews.length > 0 ? reviews : []).map((r) => (
              <div key={r.id} className="card p-8 flex flex-col items-center text-center">
                <ScoreGauge score={r.skor} />
                <h3 className="font-display font-bold text-xl text-[var(--color-text-primary)] mt-5 mb-1.5 leading-tight">{r.nama_mobil}</h3>
                <span className="text-sm text-[var(--color-text-muted)] mb-5">{r.spesifikasi}</span>
                <span className="badge-outline">{r.verdict}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES & GUIDES */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex justify-between items-end gap-6 flex-wrap mb-12">
            <div>
              <span className="font-display font-bold text-xs tracking-[0.18em] uppercase text-[var(--color-primary)] flex items-center gap-2 mb-3">
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M0 4H10L7 0H18L10 14H0L3 8H0L0 4Z" fill="currentColor"/></svg>
                Deep Dives
              </span>
              <h2 className="font-display font-bold text-3xl text-[var(--color-text-primary)]">Features &amp; Guides</h2>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-[360px] leading-relaxed">Long-form stories and practical know-how for anyone who lives for the drive.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10">
            {longform ? (
              <Link href={`/artikel/${longform.id}`} className="relative rounded-[14px] overflow-hidden min-h-[420px] bg-gradient-to-br from-[#2b2f33] to-[#0e1012] flex items-end p-10 no-underline group">
                {longform.gambar && (
                  <img src={getImageUrl(longform.gambar) || ""} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/95"></div>
                <div className="relative z-10">
                  <span className="font-display font-bold text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
                    Feature · {readingTime(longform.isi_artikel)} Min Read
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white mt-2 mb-2.5 max-w-[480px] leading-tight group-hover:text-[var(--color-primary)] transition-colors">
                    {longform.judul}
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] max-w-[440px] leading-relaxed">
                    {truncate(stripHtml(longform.isi_artikel || ""), 120)}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="rounded-[14px] min-h-[420px] bg-[var(--color-surface-soft)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] font-display">
                Belum ada artikel unggulan.
              </div>
            )}

            <div className="flex flex-col gap-0.5">
              {quickReads.length > 0 ? quickReads.map((a) => (
                <Link
                  key={a.id}
                  href={`/artikel/${a.id}`}
                  className="flex items-center justify-between gap-4 p-5 bg-[var(--color-surface-soft)] border border-[var(--color-border)] rounded-[8px] transition-all duration-200 hover:border-[var(--color-primary)]/35 no-underline group"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-display font-bold uppercase tracking-widest text-[var(--color-primary)]">
                      {a.kategori?.nama_kategori || "Editorial"}
                    </span>
                    <h4 className="font-display font-semibold text-base text-[var(--color-text-primary)] mt-1 truncate group-hover:text-[var(--color-primary)] transition-colors">
                      {a.judul}
                    </h4>
                  </div>
                  <span className="shrink-0 text-[11px] font-display text-[var(--color-text-muted)] uppercase tracking-wider">
                    {readingTime(a.isi_artikel)} min
                  </span>
                </Link>
              )) : (
                <div className="flex-1 flex items-center justify-center p-8 text-sm text-[var(--color-text-muted)] font-display bg-[var(--color-surface-soft)] border border-[var(--color-border)] rounded-[8px]">
                  More reads coming soon.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative bg-[var(--color-primary)] py-20 overflow-hidden">
        <svg className="absolute -right-10 -top-10 opacity-10 pointer-events-none" width="360" height="280" viewBox="0 0 18 14" fill="none">
          <path d="M0 4H10L7 0H18L10 14H0L3 8H0L0 4Z" fill="var(--color-dark)"/>
        </svg>
        <div className="relative max-w-[1400px] mx-auto px-8 flex justify-between items-center gap-8 flex-wrap">
          <div>
            <h2 className="font-display font-bold text-3xl text-[var(--color-dark)] max-w-[480px]">Join The Revzone Garage</h2>
            <p className="text-sm text-[var(--color-dark)]/75 mt-2.5 max-w-[440px]">Dapatkan insight otomotif terbaru, review kendaraan, dan tren industri langsung ke inbox kamu.</p>
          </div>
          <form className="flex" action="#">
            <input type="email" placeholder="you@email.com" className="px-5 py-4 border-2 border-[var(--color-dark)] border-r-0 bg-[var(--color-background)] font-sans text-sm w-[280px] outline-none text-[var(--color-text-primary)]" />
            <button type="submit" className="px-6 py-4 bg-[var(--color-dark)] text-[var(--color-primary)] font-display font-bold text-xs tracking-wider uppercase cursor-pointer border-2 border-[var(--color-dark)]">Subscribe</button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}
