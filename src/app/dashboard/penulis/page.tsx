import { supabaseAdmin } from "@/lib/supabase";
import PenulisClient from "./PenulisClient";

export default async function PenulisPage() {
  const { data: penulisList } = await supabaseAdmin
    .from("penulis")
    .select("*")
    .order("id", { ascending: true });

  const penulisData = (penulisList || []).map((p) => ({
    id: p.id,
    username: p.username,
    namaLengkap: p.nama_lengkap,
    bio: p.bio,
    avatar: p.avatar,
  }));

  return <PenulisClient initialData={penulisData} />;
}
