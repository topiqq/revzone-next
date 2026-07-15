"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Login gagal");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-hero-bg)] p-8 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden z-0">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-[var(--color-primary)]/10 rounded-full animate-float"
            style={{
              width: `${[60, 80, 45, 70, 55][i]}px`,
              height: `${[60, 80, 45, 70, 55][i]}px`,
              top: `${[10, 20, 30, 10, 50][i]}%`,
              left: `${[10, 10, 20, 20, 5][i] * (i % 2 === 0 ? 1 : 5)}%`,
              animationDelay: `${[0, 2, 4, 1, 3][i]}s`,
              animationDuration: `${[8, 10, 7, 9, 11][i]}s`,
            }}
          />
        ))}
      </div>

      <div className="bg-[var(--color-surface)] rounded-2xl shadow-xl border border-[var(--color-border)] w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 overflow-hidden relative z-10 animate-[slideIn_0.8s_cubic-bezier(0.4,0,0.2,1)]">
        <div className="bg-[var(--color-hero-bg)] p-10 flex flex-col justify-center text-[var(--color-hero-text)] relative overflow-hidden">
          <div className="hero-overlay absolute inset-0"></div>
          <div className="relative z-10">
            <h1 className="font-display font-bold text-3xl mb-4 tracking-wide">
              Selamat Datang di RevZone!
            </h1>
            <p className="text-sm opacity-80 leading-relaxed mb-6">
              Platform terdepan untuk para pecinta otomotif. Bergabunglah dengan komunitas kami dan nikmati pengalaman terbaik dalam dunia motor dan mobil.
            </p>
            <ul className="list-none mb-6">
              {["Artikel dan ulasan terbaru", "Komunitas pecinta otomotif", "Tips dan panduan lengkap", "Berita industri terkini"].map((item, i) => (
                <li key={i} className="flex items-center mb-3 text-sm opacity-80">
                  <span className="w-5 h-5 bg-[var(--color-primary)] text-[var(--color-dark)] rounded-full flex items-center justify-center mr-3 text-xs font-bold flex-shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-10 flex flex-col justify-center bg-[var(--color-surface)]">
          <div className="text-center mb-8">
            <h2 className="font-display font-bold text-3xl mb-2 text-[var(--color-text-primary)] tracking-wide">
              Masuk ke Akun
            </h2>
            <p className="text-[var(--color-text-secondary)] text-sm font-display tracking-wide">Silakan masuk untuk mengakses dashboard Anda</p>
          </div>

          {error && (
            <div className="p-3.5 rounded-[10px] mb-5 font-display font-bold text-sm text-center text-white bg-[var(--color-error)]">
              <i className="bi bi-exclamation-circle mr-2"></i>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="relative">
              <i className="bi bi-envelope absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"></i>
              <input
                type="email"
                placeholder="Masukkan email Anda"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-11 pr-4 py-4 border-2 border-[var(--color-border)] rounded-[10px] text-sm font-display font-semibold tracking-wide text-[var(--color-text-primary)] bg-[var(--color-surface-soft)] transition-all outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)]"
              />
            </div>

            <div className="relative">
              <i className="bi bi-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"></i>
              <input
                type="password"
                placeholder="Masukkan password Anda"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-11 pr-4 py-4 border-2 border-[var(--color-border)] rounded-[10px] text-sm font-display font-semibold tracking-wide text-[var(--color-text-primary)] bg-[var(--color-surface-soft)] transition-all outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary justify-center mt-3 disabled:opacity-70"
            >
              {loading ? (
                <><i className="bi bi-hourglass-split mr-2"></i>Memproses...</>
              ) : (
                <><i className="bi bi-box-arrow-in-right mr-2"></i>Masuk ke RevZone</>
              )}
            </button>
          </form>

          <div className="text-center mt-6 flex flex-col gap-3">
            <Link
              href="/register"
              className="btn-dark justify-center text-sm"
            >
              <i className="bi bi-person-plus mr-2"></i>
              Belum punya akun? Daftar sekarang!
            </Link>
            <Link href="/" className="text-[var(--color-text-muted)] no-underline font-display font-semibold text-sm tracking-wide py-2 transition-all hover:text-[var(--color-primary)]">
              <i className="bi bi-house mr-2"></i>
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
          50% { transform: translateY(-15px) rotate(180deg); opacity: 0.6; }
        }
        .animate-float { animation: float ease-in-out infinite; }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
