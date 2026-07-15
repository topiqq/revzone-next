"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type Props = {
  initialData: {
    username: string;
    namaLengkap: string;
    email: string;
    role: string;
    theme: string;
    createdAt: string;
  };
};

type Tab = {
  id: string;
  label: string;
  icon: string;
};

const tabs: Tab[] = [
  { id: "account", label: "Akun & Profil", icon: "bi-person-gear" },
  { id: "password", label: "Ganti Password", icon: "bi-lock" },
  { id: "privacy", label: "Privasi & Keamanan", icon: "bi-shield-check" },
  { id: "appearance", label: "Tema", icon: "bi-palette" },
  { id: "notifications", label: "Notifikasi", icon: "bi-bell" },
  { id: "comments", label: "Komentar", icon: "bi-chat-dots" },
];

export default function SettingsClient({ initialData }: Props) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("account");
  const [notification, setNotification] = useState<{ type: string; message: string } | null>(null);

  const showNotif = (type: string, message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl text-[var(--color-text-primary)] mb-2 tracking-wide">Pengaturan</h1>
        <p className="text-[var(--color-text-secondary)] font-display tracking-wide">Kelola akun dan preferensi Anda.</p>
        <nav className="mt-4">
          <ol className="flex list-none p-0 text-sm font-display tracking-wide">
            <li className="text-[var(--color-text-muted)]"><a href="/dashboard" className="text-[var(--color-text-muted)] no-underline hover:text-[var(--color-primary)]">Dashboard</a></li>
            <li className="mx-2 text-[var(--color-text-muted)]">→</li>
            <li className="text-[var(--color-text-secondary)]">Pengaturan</li>
          </ol>
        </nav>
      </div>

      {notification && (
        <div className={`p-4 rounded-[10px] mb-6 font-display font-bold text-sm flex items-center gap-3 tracking-wide ${notification.type === "success" ? "bg-[var(--color-success)] text-white" : "bg-[var(--color-error)] text-white"}`}>
          <i className={`bi ${notification.type === "success" ? "bi-check-circle" : "bi-exclamation-triangle"}`}></i>
          {notification.message}
        </div>
      )}

      <div className="flex gap-8 max-w-5xl">
        <div className="w-64 shrink-0">
          <nav className="card p-2 sticky top-24">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-[10px] text-sm font-display font-bold text-left border-none cursor-pointer transition-all tracking-wide ${
                  activeTab === tab.id
                    ? "bg-[var(--color-primary)] text-[var(--color-dark)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)]"
                }`}
              >
                <i className={`bi ${tab.icon}`}></i>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1 min-w-0">
          {activeTab === "account" && <AccountTab initialData={initialData} showNotif={showNotif} />}
          {activeTab === "password" && <PasswordTab showNotif={showNotif} />}
          {activeTab === "privacy" && <PrivacyTab initialData={initialData} showNotif={showNotif} router={router} />}
          {activeTab === "appearance" && <AppearanceTab showNotif={showNotif} />}
          {activeTab === "notifications" && <PlaceholderTab icon="bi-bell" title="Notifikasi" description="Atur preferensi notifikasi Anda. Fitur ini akan segera hadir." />}
          {activeTab === "comments" && <PlaceholderTab icon="bi-chat-dots" title="Komentar" description="Atur preferensi komentar Anda. Fitur ini akan segera hadir." />}
        </div>
      </div>
    </>
  );
}

function AccountTab({ initialData, showNotif }: { initialData: Props["initialData"]; showNotif: (t: string, m: string) => void }) {
  const [username, setUsername] = useState(initialData.username);
  const [namaLengkap, setNamaLengkap] = useState(initialData.namaLengkap);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/penulis/profile", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, namaLengkap }),
      });
      if (res.ok) {
        showNotif("success", "Profil berhasil disimpan");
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
    <div className="card p-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--color-primary)]"></div>
      <h2 className="font-display font-bold text-xl text-[var(--color-text-primary)] mb-6 flex items-center gap-2 tracking-wide">
        <i className="bi bi-person-gear text-[var(--color-primary)]"></i> Akun & Profil
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-md">
        <div>
          <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide"><i className="bi bi-envelope mr-2"></i>Email</label>
          <input type="email" value={initialData.email} readOnly className="w-full px-5 py-4 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-muted)] font-display" />
        </div>
        <div>
          <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide"><i className="bi bi-shield mr-2"></i>Role</label>
          <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-display font-bold tracking-wide bg-[var(--color-primary)] text-[var(--color-dark)]">{initialData.role}</span>
        </div>
        <div>
          <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide"><i className="bi bi-at mr-2"></i>Username</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required placeholder="username_penulis" className="w-full px-5 py-4 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none transition-all focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] font-display tracking-wide" />
        </div>
        <div>
          <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide"><i className="bi bi-person mr-2"></i>Nama Lengkap</label>
          <input type="text" value={namaLengkap} onChange={(e) => setNamaLengkap(e.target.value)} required placeholder="Nama lengkap" className="w-full px-5 py-4 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none transition-all focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] font-display tracking-wide" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary disabled:opacity-70">
          <i className="bi bi-check-circle"></i>
          {loading ? "Menyimpan..." : "Simpan Profil"}
        </button>
      </form>
    </div>
  );
}

function PasswordTab({ showNotif }: { showNotif: (t: string, m: string) => void }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showNotif("danger", "Konfirmasi password tidak cocok"); return;
    }
    if (newPassword.length < 6) {
      showNotif("danger", "Password minimal 6 karakter"); return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/users/password", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        showNotif("success", "Password berhasil diganti");
        setCurrentPassword(""); setNewPassword(""); setConfirmPassword("");
      } else {
        showNotif("danger", data.message || "Gagal mengganti password");
      }
    } catch {
      showNotif("danger", "Terjadi kesalahan sistem");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--color-primary)]"></div>
      <h2 className="font-display font-bold text-xl text-[var(--color-text-primary)] mb-6 flex items-center gap-2 tracking-wide">
        <i className="bi bi-lock text-[var(--color-primary)]"></i> Ganti Password
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-md">
        <div>
          <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Password Saat Ini</label>
          <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required placeholder="********" className="w-full px-5 py-4 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none transition-all focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] font-display tracking-wide" />
        </div>
        <div>
          <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Password Baru</label>
          <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required placeholder="Min. 6 karakter" className="w-full px-5 py-4 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none transition-all focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] font-display tracking-wide" />
        </div>
        <div>
          <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Konfirmasi Password Baru</label>
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required placeholder="Ulangi password baru" className="w-full px-5 py-4 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none transition-all focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] font-display tracking-wide" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary disabled:opacity-70">
          <i className="bi bi-check-circle"></i>
          {loading ? "Menyimpan..." : "Ganti Password"}
        </button>
      </form>
    </div>
  );
}

function PrivacyTab({ initialData, showNotif, router }: { initialData: Props["initialData"]; showNotif: (t: string, m: string) => void; router: ReturnType<typeof useRouter> }) {
  const [showDelete, setShowDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch("/api/users/account", { method: "DELETE" });
      if (res.ok) {
        router.push("/login");
      } else {
        const data = await res.json();
        showNotif("danger", data.message || "Gagal menghapus akun");
        setShowDelete(false);
      }
    } catch {
      showNotif("danger", "Terjadi kesalahan sistem");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="card p-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--color-primary)]"></div>
      <h2 className="font-display font-bold text-xl text-[var(--color-text-primary)] mb-6 flex items-center gap-2 tracking-wide">
        <i className="bi bi-shield-check text-[var(--color-primary)]"></i> Privasi & Keamanan
      </h2>

      <div className="space-y-4 mb-8 max-w-md">
        <h3 className="font-display font-bold text-[var(--color-text-primary)] text-sm tracking-wide">Informasi Akun</h3>
        <div className="bg-[var(--color-surface-soft)] rounded-[12px] p-4 space-y-3">
          <div className="flex justify-between">
            <span className="text-sm font-display text-[var(--color-text-muted)] tracking-wide">Email</span>
            <span className="text-sm font-display font-semibold text-[var(--color-text-primary)] tracking-wide">{initialData.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm font-display text-[var(--color-text-muted)] tracking-wide">Role</span>
            <span className="text-sm font-display font-semibold text-[var(--color-text-primary)] capitalize tracking-wide">{initialData.role}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm font-display text-[var(--color-text-muted)] tracking-wide">Member sejak</span>
            <span className="text-sm font-display font-semibold text-[var(--color-text-primary)] tracking-wide">{initialData.createdAt ? new Date(initialData.createdAt).toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" }) : "-"}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--color-error)]/20 pt-8">
        <div className="bg-[var(--color-error)]/5 border border-[var(--color-error)]/20 rounded-[12px] p-6 max-w-md">
          <h3 className="font-display font-bold text-[var(--color-error)] mb-2 flex items-center gap-2 tracking-wide"><i className="bi bi-exclamation-triangle"></i> Zona Berbahaya</h3>
          <p className="text-sm text-[var(--color-error)]/80 mb-4 font-display">Hapus akun Anda secara permanen. Data penulis akan dialihkan ke admin, artikel tetap aman.</p>
          <button onClick={() => setShowDelete(true)} className="btn-danger">
            <i className="bi bi-trash"></i> Hapus Akun
          </button>
        </div>
      </div>

      {showDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="bg-[var(--color-surface)] rounded-2xl max-w-md w-11/12 shadow-xl border border-[var(--color-border)]">
            <div className="bg-[var(--color-hero-bg)] text-[var(--color-hero-text)] px-8 py-5 rounded-t-2xl">
              <h5 className="font-display font-bold flex items-center gap-2 tracking-wide"><i className="bi bi-exclamation-triangle"></i> Konfirmasi Hapus Akun</h5>
            </div>
            <div className="p-8">
              <p className="text-[var(--color-text-secondary)] mb-4 font-display tracking-wide">Apakah Anda yakin ingin menghapus akun ini?</p>
              <div className="bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 rounded-[10px] p-4 mb-4">
                <p className="text-sm text-[var(--color-text-primary)] font-display">Data penulis akan dialihkan ke admin. Artikel tidak akan hilang. Tindakan ini tidak dapat dibatalkan.</p>
              </div>
            </div>
            <div className="flex justify-end gap-3 px-8 py-5 border-t border-[var(--color-divider)]">
              <button onClick={() => setShowDelete(false)} className="btn-secondary text-sm px-6 py-3">Batal</button>
              <button onClick={handleDelete} disabled={deleting} className="btn-danger text-sm px-6 py-3 disabled:opacity-70">
                <i className="bi bi-trash"></i> {deleting ? "Menghapus..." : "Hapus Akun"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function applyTheme(theme: string) {
  localStorage.setItem("revzone-theme", theme);
  document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
  window.dispatchEvent(new CustomEvent("revzone-theme-change"));
}

function AppearanceTab({ showNotif }: { showNotif: (t: string, m: string) => void }) {
  const [theme, setTheme] = useState("light");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("revzone-theme");
    if (saved) setTheme(saved);
  }, []);

  const themes = [
    { id: "light", label: "Light Mode", icon: "bi-sun", desc: "Tampilan cerah & nyaman dibaca" },
    { id: "dark", label: "Night Drive", icon: "bi-moon", desc: "Tampilan gelap khas otomotif" },
  ];

  const handleChange = async (newTheme: string) => {
    setTheme(newTheme);
    applyTheme(newTheme);
    setLoading(true);
    try {
      await fetch("/api/users/theme", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: newTheme }),
      });
      showNotif("success", "Tema berhasil disimpan");
    } catch {
      showNotif("danger", "Gagal menyimpan tema");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--color-primary)]"></div>
      <h2 className="font-display font-bold text-xl text-[var(--color-text-primary)] mb-6 flex items-center gap-2 tracking-wide">
        <i className="bi bi-palette text-[var(--color-primary)]"></i> Tema
      </h2>
      <p className="text-[var(--color-text-secondary)] text-sm mb-6 font-display tracking-wide">Pilih tema tampilan dashboard Anda.</p>
      <div className="grid grid-cols-2 gap-4 max-w-md">
        {themes.map((t) => (
          <button
            key={t.id}
            onClick={() => handleChange(t.id)}
            disabled={loading}
            className={`p-6 rounded-[12px] border-2 text-center cursor-pointer transition-all disabled:opacity-70 ${
              theme === t.id
                ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10"
                : "border-[var(--color-border)] hover:border-[var(--color-text-muted)] bg-[var(--color-surface)]"
            }`}
          >
            <i className={`bi ${t.icon} text-2xl ${theme === t.id ? "text-[var(--color-primary)]" : "text-[var(--color-text-muted)]"}`}></i>
            <p className={`font-display font-bold mt-3 text-sm tracking-wide ${theme === t.id ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-secondary)]"}`}>{t.label}</p>
            <p className="text-xs text-[var(--color-text-muted)] mt-1 font-display">{t.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function PlaceholderTab({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="card p-12 text-center">
      <div className="w-20 h-20 mx-auto mb-6 bg-[var(--color-surface-soft)] rounded-full flex items-center justify-center text-3xl text-[var(--color-text-muted)]">
        <i className={`bi ${icon}`}></i>
      </div>
      <h2 className="font-display font-bold text-xl text-[var(--color-text-primary)] mb-2 tracking-wide">{title}</h2>
      <p className="text-[var(--color-text-secondary)] text-sm font-display">{description}</p>
    </div>
  );
}
