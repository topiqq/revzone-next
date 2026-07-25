import { supabaseAdmin } from "@/lib/supabase";
import SpecsClient from "./SpecsClient";

export default async function SpecsDashboardPage() {
  const { data: specsList } = await supabaseAdmin
    .from("specs_mobil")
    .select("*")
    .order("merek", { ascending: true })
    .order("model", { ascending: true });

  const specsData = (specsList || []).map((s) => ({
    id: s.id,
    merek: s.merek,
    model: s.model,
    tahun: s.tahun,
    mesin: s.mesin,
    tenaga: s.tenaga,
    torsi: s.torsi,
    transmisi: s.transmisi,
    penggerak: s.penggerak,
    topSpeed: s.top_speed,
    akselerasi: s.akselerasi,
    harga: s.harga,
    gambar: s.gambar,
  }));

  return <SpecsClient initialData={specsData} />;
}
