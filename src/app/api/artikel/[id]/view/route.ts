import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const { data: current } = await supabaseAdmin
    .from("artikel")
    .select("views")
    .eq("id", parseInt(id))
    .single();

  const newViews = (current?.views || 0) + 1;

  await supabaseAdmin
    .from("artikel")
    .update({ views: newViews })
    .eq("id", parseInt(id));

  return NextResponse.json({ success: true, views: newViews });
}
