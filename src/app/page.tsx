import { supabase } from "@/lib/supabase";
import { getSession } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { stripHtml, truncate, formatDate, getImageUrl } from "@/lib/utils";

type SearchParams = Promise<{ [key: string]: string | undefined }>;

export default async function HomePage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const session = await getSession();
  const filterCategoryId = searchParams.category || null;

  const { data: articles } = await supabase
    .from("artikel")
    .select("*, kategori:kategori_artikel(nama_kategori), penulis!inner(nama_lengkap)", { count: "exact" })
    .order("hari_tanggal", { ascending: false })
    .limit(6);

  const { data: categories } = await supabase
    .from("kategori_artikel")
    .select("*")
    .order("nama_kategori", { ascending: true });

  const firstArticle = articles?.[0];
  const newsArticles = articles?.slice(0, 3) || [];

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

          {/* Hero Mid - Car Art */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#2b2f33] via-[#0e1012] to-[#1a1d1f]">
            <svg className="w-full h-full" viewBox="0 0 700 500" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="carGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3a4045"/>
                  <stop offset="55%" stopColor="#101214"/>
                  <stop offset="100%" stopColor="#1c2023"/>
                </linearGradient>
              </defs>
              <rect width="700" height="500" fill="url(#carGrad)"/>
              <ellipse cx="350" cy="470" rx="340" ry="26" fill="#000" opacity="0.4"/>
              <path d="M60 340 C140 300 220 260 330 250 C430 242 520 250 610 300 C630 315 640 330 636 345 L600 360 L520 360 C500 330 460 320 430 340 L260 340 C240 315 200 310 175 335 L70 360 Z" fill="#22262a" stroke="#3a4045" strokeWidth="2"/>
              <path d="M210 260 C250 220 300 200 350 200 C395 200 430 215 455 245 L430 250 C400 225 360 220 330 232 C300 244 275 255 255 262 Z" fill="#181b1e"/>
              <circle cx="180" cy="358" r="46" fill="#0b0c0d" stroke="#2c3034" strokeWidth="6"/>
              <circle cx="180" cy="358" r="18" fill="#3a4045"/>
              <circle cx="520" cy="358" r="46" fill="#0b0c0d" stroke="#2c3034" strokeWidth="6"/>
              <circle cx="520" cy="358" r="18" fill="#3a4045"/>
              <rect x="560" y="288" width="55" height="10" rx="5" fill="#B8FF2C" opacity="0.9"/>
              <rect x="558" y="300" width="45" height="6" rx="3" fill="#B8FF2C" opacity="0.5"/>
              <line x1="0" y1="410" x2="700" y2="410" stroke="#2c3034" strokeWidth="2"/>
              <line x1="0" y1="440" x2="700" y2="440" stroke="#22262a" strokeWidth="1"/>
            </svg>
          </div>

          {/* Hero Right - Trending */}
          <div className="bg-[var(--color-background)] text-[var(--color-text-primary)] p-8 lg:p-10">
            <span className="font-display font-bold text-xs tracking-[0.18em] uppercase text-[var(--color-primary)] mb-6 flex items-center gap-2">
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M0 4H10L7 0H18L10 14H0L3 8H0L0 4Z" fill="currentColor"/></svg>
              Trending
            </span>
            {articles?.slice(0, 3).map((a) => (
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
                    {a.penulis ? (a.penulis as { nama_lengkap: string }).nama_lengkap : "Anonim"}
                  </span>
                </div>
              </Link>
            ))}
            <Link href="/?section=news" className="font-display font-semibold text-xs tracking-wider uppercase text-[var(--color-primary)] mt-5 inline-flex items-center gap-2">
              View All Articles
              <svg width="14" height="10" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2"><line x1="0" y1="6" x2="14" y2="6"/><polyline points="9 1 14 6 9 11"/></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* LATEST NEWS */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex justify-between items-end gap-6 flex-wrap mb-12">
            <div>
              <span className="font-display font-bold text-xs tracking-[0.18em] uppercase text-[var(--color-primary)] flex items-center gap-2 mb-3">
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M0 4H10L7 0H18L10 14H0L3 8H0L0 4Z" fill="currentColor"/></svg>
                Fresh Off The Line
              </span>
              <h2 className="font-display font-bold text-3xl text-[var(--color-text-primary)]">Latest News</h2>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-[360px] leading-relaxed">The stories shaping the industry this week — from the track to the showroom floor.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {newsArticles.length > 0 ? newsArticles.map((a) => (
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
                    {a.kategori ? (a.kategori as { nama_kategori: string }).nama_kategori : "Editorial"}
                  </span>
                  <h3 className="font-display font-semibold text-lg text-white mt-2.5 mb-3 leading-tight line-clamp-2">{a.judul}</h3>
                  <div className="flex justify-between text-[11px] font-display tracking-wider text-[var(--color-text-muted)] uppercase">
                    <span>{(a.penulis as { nama_lengkap: string })?.nama_lengkap || "Anonim"}</span>
                    <span>{a.hari_tanggal ? formatDate(a.hari_tanggal) : ""}</span>
                  </div>
                </div>
              </Link>
            )) : (
              <div className="col-span-full text-center py-16 text-[var(--color-text-muted)] font-display">Belum ada artikel.</div>
            )}
          </div>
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

          <div>
            {[
              { name: "GT-Series Track Coupe", spec: "Rear-wheel · 3.9L Twin-Turbo · 510 HP", score: 94 },
              { name: "Sport Sedan CS", spec: "Rear-wheel · 3.0L Inline-6 · 460 HP", score: 91 },
              { name: "Z-Class Performance Coupe", spec: "Rear-wheel · 6.2L V8 · 670 HP", score: 90 },
            ].map((r, i) => (
              <div key={i} className={`grid grid-cols-[120px_1fr_auto_160px] items-center gap-7 py-6 ${i === 0 ? "border-t border-white/10" : ""} border-b border-white/10`}>
                <div className="w-[120px] h-20 rounded-[8px] bg-gradient-to-br from-[#2b2f33] to-[#0e1012] overflow-hidden flex items-center justify-center text-[var(--color-text-muted)]">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-[var(--color-text-primary)] leading-tight mb-1">{r.name}</h3>
                  <span className="text-sm text-[var(--color-text-muted)]">{r.spec}</span>
                </div>
                <div className="text-center">
                  <div className="font-display font-bold text-2xl text-[var(--color-primary)]">{r.score / 10}</div>
                  <div className="text-[9px] font-display tracking-widest text-[var(--color-text-muted)] uppercase">Score</div>
                </div>
                <div className="w-full h-1.5 bg-[var(--color-surface)] rounded-full overflow-hidden">
                  <div className="h-full bg-[var(--color-primary)] rounded-full" style={{ width: `${r.score}%` }}></div>
                </div>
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
            <Link href={articles?.[0] ? `/artikel/${articles[0].id}` : "#"} className="relative rounded-[14px] overflow-hidden min-h-[420px] bg-gradient-to-br from-[#2b2f33] to-[#0e1012] flex items-end p-10 no-underline group">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/95"></div>
              <div className="relative z-10">
                <span className="font-display font-bold text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
                  Feature · 14 Min Read
                </span>
                <h3 className="font-display font-bold text-2xl text-white mt-2 mb-2.5 max-w-[480px] leading-tight group-hover:text-[var(--color-primary)] transition-colors">
                  {articles?.[1]?.judul || "What a Decade of Turbo Downsizing Actually Cost Us"}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] max-w-[440px] leading-relaxed">
                  {articles?.[1]
                    ? truncate(stripHtml(articles[1].isi_artikel || ""), 120)
                    : "Smaller engines, bigger numbers — but something was lost along the way."}
                </p>
              </div>
            </Link>

            <div className="flex flex-col gap-0.5">
              {[
                { num: "01", title: "How to Read a Dyno Chart" },
                { num: "02", title: "Track Day Prep Checklist" },
                { num: "03", title: "Understanding Turbo Lag" },
                { num: "04", title: "Choosing Your First Track Tire" },
              ].map((g) => (
                <div key={g.num} className="flex items-center justify-between gap-4 p-5 bg-[var(--color-surface-soft)] border border-[var(--color-border)] rounded-[8px] transition-all duration-200 hover:border-[var(--color-primary)]/35 cursor-pointer">
                  <span className="font-display font-bold text-sm text-[var(--color-primary)] w-7">{g.num}</span>
                  <h4 className="font-display font-semibold text-base text-[var(--color-text-primary)] flex-1">{g.title}</h4>
                  <svg width="14" height="10" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--color-text-muted)]"><line x1="0" y1="6" x2="14" y2="6"/><polyline points="9 1 14 6 9 11"/></svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-[var(--color-primary)] py-20">
        <div className="max-w-[1400px] mx-auto px-8 flex justify-between items-center gap-8 flex-wrap">
          <div>
            <h2 className="font-display font-bold text-3xl text-[var(--color-dark)] max-w-[480px]">Get the Inside Line</h2>
            <p className="text-sm text-[var(--color-dark)]/75 mt-2.5 max-w-[440px]">One email a week. New reviews, feature drops and the odd hot take from the garage.</p>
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
