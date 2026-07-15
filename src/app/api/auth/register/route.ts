import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { hashPassword } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password, role } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Semua kolom harus diisi" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { message: "Password minimal 6 karakter" },
        { status: 400 }
      );
    }

    const { data: existing } = await supabaseAdmin
      .from("users")
      .select("id")
      .eq("email", email)
      .single();

    if (existing) {
      return NextResponse.json(
        { message: "Email sudah terdaftar!" },
        { status: 400 }
      );
    }

    if (role === "admin") {
      const { count } = await supabaseAdmin
        .from("users")
        .select("*", { count: "exact", head: true })
        .eq("role", "admin");

      if (count && count >= 1) {
        return NextResponse.json(
          { message: "Hanya satu administrator yang diizinkan", code: "ADMIN_LIMIT" },
          { status: 400 }
        );
      }
    }

    const hashedPassword = await hashPassword(password);

    const { error } = await supabaseAdmin.from("users").insert({
      email,
      password: hashedPassword,
      role,
    });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { message: "Terjadi kesalahan sistem" },
      { status: 500 }
    );
  }
}
