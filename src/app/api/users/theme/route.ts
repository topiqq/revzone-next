import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { data: user } = await supabaseAdmin
    .from("users")
    .select("theme")
    .eq("id", session.id)
    .single();

  return NextResponse.json({ theme: user?.theme || "light" });
}

export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { theme } = await req.json();
    const { error } = await supabaseAdmin
      .from("users")
      .update({ theme })
      .eq("id", session.id);

    if (error) throw error;
    return NextResponse.json({ success: true, theme });
  } catch {
    return NextResponse.json({ message: "Gagal menyimpan tema" }, { status: 500 });
  }
}
