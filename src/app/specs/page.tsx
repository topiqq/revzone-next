import { getSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { getImageUrl } from "@/lib/utils";

export default async function SpecsPage() {
  const session = await getSession();

  const { data: merekList } = await supabase
    .from("specs_mobil")
    .select("merek")
    .order("merek", { ascending: true });

  const mereks = [...new Set((merekList || []).map((s) => s.merek))];

  const { data: specs } = await supabase
    .from("specs_mobil")
    .select("*")
    .order("merek", { ascending: true })
    .order("model", { ascending: true });

  return (
    <>
      <Navbar session={session} />
      <div className="max-w-[1400px] mx-auto px-8 py-12">
        <div className="mb-10">
          <h1 className="font-display font-bold text-4xl text-[var(--color-text-primary)] mb-3 tracking-wide">Database Spesifikasi</h1>
          <p className="text-[var(--color-text-secondary)] max-w-[520px]">Lihat spesifikasi teknis lengkap berbagai mobil dari berbagai merek.</p>
        </div>

        {/* Merek filter chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          <Link href="/specs" className="chip-nav active">Semua Merek</Link>
          {mereks.map((m) => (
            <Link key={m} href={`/specs?merek=${encodeURIComponent(m)}`} className="chip-nav">{m}</Link>
          ))}
        </div>

        {specs && specs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specs.map((s) => (
              <Link key={s.id} href={`/specs/${s.id}`} className="card p-6 no-underline group hover:-translate-y-1.5 transition-all duration-300 hover:border-[var(--color-primary)]/35">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-[10px] font-display font-bold uppercase tracking-widest text-[var(--color-primary)]">{s.merek}</span>
                    <h3 className="font-display font-bold text-xl text-[var(--color-text-primary)] mt-0.5 group-hover:text-[var(--color-primary)] transition-colors">{s.model}</h3>
                  </div>
                  {s.tahun && <span className="text-xs font-display text-[var(--color-text-muted)]">{s.tahun}</span>}
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  {s.mesin && <SpecRow label="Mesin" value={s.mesin} />}
                  {s.tenaga && <SpecRow label="Tenaga" value={s.tenaga} />}
                  {s.transmisi && <SpecRow label="Transmisi" value={s.transmisi} />}
                  {s.penggerak && <SpecRow label="Penggerak" value={s.penggerak} />}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-[var(--color-text-muted)] font-display">Belum ada data spesifikasi mobil.</div>
        )}
      </div>
      <Footer />
    </>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-[10px] font-display uppercase tracking-widest text-[var(--color-text-muted)]">{label}</span>
      <p className="text-sm text-[var(--color-text-secondary)] truncate">{value}</p>
    </div>
  );
}
