import { getSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { getImageUrl } from "@/lib/utils";

export default async function SpecsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();

  const { data: spec, error } = await supabase
    .from("specs_mobil")
    .select("*")
    .eq("id", parseInt(id))
    .single();

  if (error || !spec) notFound();

  const specs: [string, string | null][] = [
    ["Merek", spec.merek],
    ["Model", spec.model],
    ["Tahun", spec.tahun?.toString() || null],
    ["Mesin", spec.mesin],
    ["Tenaga", spec.tenaga],
    ["Torsi", spec.torsi],
    ["Transmisi", spec.transmisi],
    ["Penggerak", spec.penggerak],
    ["Top Speed", spec.top_speed],
    ["Akselerasi (0-100)", spec.akselerasi],
    ["Harga", spec.harga],
  ];

  return (
    <>
      <Navbar session={session} />
      <div className="max-w-[1400px] mx-auto px-8 py-12">
        <Link href="/specs" className="btn-secondary text-sm px-4 py-2 mb-8 inline-flex items-center gap-2">
          <i className="bi bi-arrow-left"></i> Kembali ke Database
        </Link>

        <div className="card p-8 md:p-12">
          <div className="flex items-start justify-between gap-6 flex-wrap mb-8">
            <div>
              <span className="text-xs font-display font-bold uppercase tracking-widest text-[var(--color-primary)]">{spec.merek}</span>
              <h1 className="font-display font-bold text-3xl md:text-4xl text-[var(--color-text-primary)] mt-1 tracking-wide">{spec.model}</h1>
            </div>
            {spec.tahun && <span className="text-sm font-display text-[var(--color-text-muted)] bg-[var(--color-surface-soft)] px-4 py-2 rounded-[8px]">{spec.tahun}</span>}
          </div>

          {spec.gambar && (
            <img src={getImageUrl(spec.gambar) || ""} alt={`${spec.merek} ${spec.model}`} className="w-full h-auto max-h-[400px] object-cover rounded-[18px] mb-10" />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specs.filter(([, v]) => v).map(([label, value]) => (
              <div key={label} className="bg-[var(--color-surface-soft)] rounded-[12px] p-5">
                <span className="text-[10px] font-display font-bold uppercase tracking-widest text-[var(--color-text-muted)]">{label}</span>
                <p className="text-base font-display font-semibold text-[var(--color-text-primary)] mt-1">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
