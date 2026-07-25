import { supabase } from "@/lib/supabase";
import { getImageUrl } from "@/lib/utils";
import Link from "next/link";

export default async function TrendingWidget() {
  const { data: trending } = await supabase
    .from("artikel")
    .select("id, judul, gambar, views, penulis(nama_lengkap)")
    .order("views", { ascending: false })
    .limit(5);

  if (!trending || trending.length === 0) return null;

  return (
    <div className="card p-6">
      <h3 className="font-display font-bold text-xl mb-4 tracking-wide text-[var(--color-text-primary)] flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
        Trending
      </h3>
      <div className="space-y-3">
        {trending.map((a, i) => (
          <Link key={a.id} href={`/artikel/${a.id}`} className="flex gap-3 items-start no-underline group">
            <span className="font-mono-stat text-lg font-bold text-[var(--color-text-muted)] w-6 shrink-0 text-center">{i + 1}</span>
            <div className="w-12 h-12 rounded-[6px] shrink-0 overflow-hidden bg-gradient-to-br from-[#2b2f33] to-[#0e1012] flex items-center justify-center text-[var(--color-text-muted)]">
              {a.gambar ? (
                <img src={getImageUrl(a.gambar) || ""} alt="" className="w-full h-full object-cover" />
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              )}
            </div>
            <div className="min-w-0">
              <h4 className="font-display font-semibold text-sm text-[var(--color-text-primary)] leading-snug line-clamp-2 group-hover:text-[var(--color-primary)] transition-colors">{a.judul}</h4>
              <span className="text-[10px] font-display text-[var(--color-text-muted)] uppercase tracking-wider mt-0.5 block">{a.views || 0} views</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
