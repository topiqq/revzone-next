import { supabaseAdmin } from "@/lib/supabase";
import ReviewsClient from "./ReviewsClient";

export default async function ReviewsPage() {
  const { data: reviewsList } = await supabaseAdmin
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false });

  const reviewsData = (reviewsList || []).map((r) => ({
    id: r.id,
    namaMobil: r.nama_mobil,
    spesifikasi: r.spesifikasi,
    skor: r.skor,
    verdict: r.verdict,
    gambar: r.gambar,
  }));

  return <ReviewsClient initialData={reviewsData} />;
}
