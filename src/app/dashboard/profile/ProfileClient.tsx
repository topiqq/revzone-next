"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Props = {
  initialData: {
    username: string;
    namaLengkap: string;
    email: string;
  };
};

export default function ProfileClient({ initialData }: Props) {
  const router = useRouter();
  const [username, setUsername] = useState(initialData.username);
  const [namaLengkap, setNamaLengkap] = useState(initialData.namaLengkap);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: string; message: string } | null>(null);

  const showNotif = (type: string, message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/penulis/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, namaLengkap }),
      });
      if (res.ok) {
        showNotif("success", "Profil berhasil disimpan");
        router.refresh();
      } else {
        const data = await res.json();
        showNotif("danger", data.message || "Gagal menyimpan profil");
      }
    } catch {
      showNotif("danger", "Terjadi kesalahan sistem");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl text-[var(--color-text-primary)] mb-2 tracking-wide">Profile Penulis</h1>
        <p className="text-[var(--color-text-secondary)]">Kelola informasi profil penulis Anda.</p>
        <nav className="mt-4">
          <ol className="flex list-none p-0 text-sm font-display tracking-wide">
            <li className="text-[var(--color-text-muted)]"><Link href="/dashboard" className="text-[var(--color-text-muted)] no-underline hover:text-[var(--color-primary)]">Dashboard</Link></li>
            <li className="mx-2 text-[var(--color-text-muted)]">→</li>
            <li className="text-[var(--color-text-secondary)]">Profile</li>
          </ol>
        </nav>
      </div>

      {notification && (
        <div className={`p-4 rounded-[10px] mb-6 font-display font-bold text-sm flex items-center gap-3 tracking-wide ${notification.type === "success" ? "bg-[var(--color-success)] text-white" : "bg-[var(--color-error)] text-white"}`}>
          <i className={`bi ${notification.type === "success" ? "bi-check-circle" : "bi-exclamation-triangle"}`}></i>
          {notification.message}
        </div>
      )}

      <div className="max-w-2xl">
        <div className="card p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--color-primary)]"></div>

          <div className="flex items-center gap-6 mb-8 pb-6 border-b border-[var(--color-divider)]">
            <div className="w-20 h-20 rounded-full bg-[var(--color-dark)] flex items-center justify-center text-[var(--color-primary)] text-3xl font-bold flex-shrink-0 font-display">
              {(namaLengkap || initialData.email).charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-[var(--color-text-primary)] tracking-wide">{namaLengkap || "Belum diisi"}</h2>
              <p className="text-[var(--color-text-muted)] text-sm">{initialData.email}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">
                <i className="bi bi-envelope mr-2"></i>Email
              </label>
              <input type="email" value={initialData.email} readOnly className="w-full px-5 py-4 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-muted)]" />
            </div>

            <div>
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">
                <i className="bi bi-at mr-2"></i>Username
              </label>
              <div className="flex">
                <span className="inline-flex items-center px-4 bg-[var(--color-surface-soft)] border border-r-0 border-[var(--color-border)] rounded-l-[10px] text-sm text-[var(--color-text-muted)]">
                  <i className="bi bi-at"></i>
                </span>
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required placeholder="username_penulis" className="flex-1 px-5 py-4 border border-[var(--color-border)] rounded-r-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none transition-all focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)]" />
              </div>
            </div>

            <div>
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">
                <i className="bi bi-person mr-2"></i>Nama Lengkap
              </label>
              <input type="text" value={namaLengkap} onChange={(e) => setNamaLengkap(e.target.value)} required placeholder="Nama lengkap Anda" className="w-full px-5 py-4 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none transition-all focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)]" />
            </div>

            <button type="submit" disabled={loading} className="btn-primary disabled:opacity-70">
              <i className="bi bi-check-circle"></i>
              {loading ? "Menyimpan..." : "Simpan Profil"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
