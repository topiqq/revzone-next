"use client";

import { useState } from "react";

type User = {
  id: number;
  email: string;
  role: string;
};

export default function UsersClient({ initialData }: { initialData: User[] }) {
  const [userList, setUserList] = useState(initialData);
  const [page, setPage] = useState(1);
  const perPage = 10;
  const totalPages = Math.ceil(userList.length / perPage);
  const paginatedData = userList.slice((page - 1) * perPage, page * perPage);
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [editItem, setEditItem] = useState<User | null>(null);
  const [deleteItem, setDeleteItem] = useState<User | null>(null);
  const [formEmail, setFormEmail] = useState("");
  const [formPassword, setFormPassword] = useState("");
  const [formRole, setFormRole] = useState("user");
  const [notification, setNotification] = useState<{ type: string; message: string } | null>(null);

  const showNotif = (type: string, message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/users", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: formEmail, password: formPassword, role: formRole }),
    });
    const data = await res.json();
    if (res.ok) {
      setUserList([...userList, data.user]);
      setShowAdd(false); setFormEmail(""); setFormPassword(""); setFormRole("user");
      showNotif("success", "User berhasil ditambahkan");
    } else {
      showNotif("danger", data.message || "Gagal menambah user");
    }
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editItem) return;
    const body: Record<string, string | number> = { id: editItem.id, email: formEmail, role: formRole };
    if (formPassword) body.password = formPassword;
    const res = await fetch("/api/users", {
      method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    const data = await res.json();
    if (res.ok) {
      setUserList(userList.map((u) => (u.id === editItem.id ? data.user : u)));
      setShowEdit(false); setEditItem(null); setFormPassword("");
      showNotif("success", "User berhasil diubah");
    } else {
      showNotif("danger", data.message || "Gagal mengubah user");
    }
  };

  const handleDelete = async () => {
    if (!deleteItem) return;
    const res = await fetch("/api/users", {
      method: "DELETE", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: deleteItem.id }),
    });
    if (res.ok) {
      setUserList(userList.filter((u) => u.id !== deleteItem.id));
      setShowDelete(false); setDeleteItem(null);
      showNotif("success", "User berhasil dihapus");
    } else {
      const data = await res.json();
      showNotif("danger", data.message || "Gagal menghapus user");
    }
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl text-[var(--color-text-primary)] mb-2 tracking-wide">Manajemen Users</h1>
        <p className="text-[var(--color-text-secondary)]">Kelola semua akun pengguna yang terdaftar di website Anda.</p>
        <nav className="mt-4">
          <ol className="flex list-none p-0 text-sm font-display tracking-wide">
            <li className="text-[var(--color-text-muted)]"><a href="/dashboard" className="text-[var(--color-text-muted)] no-underline hover:text-[var(--color-primary)]">Dashboard</a></li>
            <li className="mx-2 text-[var(--color-text-muted)]">→</li>
            <li className="text-[var(--color-text-secondary)]">Users</li>
          </ol>
        </nav>
      </div>

      {notification && (
        <div className={`p-4 rounded-[10px] mb-6 font-display font-bold text-sm flex items-center gap-3 tracking-wide ${notification.type === "success" ? "bg-[var(--color-success)] text-white" : "bg-[var(--color-error)] text-white"}`}>
          <i className={`bi ${notification.type === "success" ? "bi-check-circle" : "bi-exclamation-triangle"}`}></i>
          {notification.message}
        </div>
      )}

      <div className="flex justify-between items-center mb-8">
        <button onClick={() => { setShowAdd(true); setFormEmail(""); setFormPassword(""); setFormRole("user"); }} className="btn-primary text-sm">
          <i className="bi bi-person-plus"></i> Tambah User Baru
        </button>
        <span className="text-[var(--color-text-muted)] font-display tracking-wide">Total: {userList.length} user</span>
      </div>

      {userList.length > 0 ? (
        <div className="card shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[var(--color-surface-soft)] border-b border-[var(--color-divider)]">
                  <th className="text-left px-6 py-4 text-xs font-display font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">NO</th>
                  <th className="text-left px-6 py-4 text-xs font-display font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Email</th>
                  <th className="text-left px-6 py-4 text-xs font-display font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Role</th>
                  <th className="text-right px-6 py-4 text-xs font-display font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((u, index) => (
                  <tr key={u.id} className="border-b border-[var(--color-divider)] last:border-b-0 hover:bg-[var(--color-surface-soft)] transition-colors">
                    <td className="px-6 py-4 text-sm font-mono text-[var(--color-text-muted)]">{(page - 1) * perPage + index + 1}</td>
                    <td className="px-6 py-4 text-sm text-[var(--color-text-primary)] font-display font-semibold tracking-wide">{u.email}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-display font-bold tracking-wide ${u.role === "admin" ? "bg-[var(--color-primary)] text-[var(--color-dark)]" : "bg-[var(--color-surface-soft)] text-[var(--color-text-primary)]"}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => { setEditItem(u); setFormEmail(u.email); setFormRole(u.role); setFormPassword(""); setShowEdit(true); }} className="bg-[var(--color-success)] text-white px-4 py-2 rounded-[8px] text-sm font-display font-bold border-none cursor-pointer flex items-center gap-1 transition-all hover:-translate-y-px hover:shadow-md tracking-wide">
                          <i className="bi bi-pencil"></i> Edit
                        </button>
                        <button onClick={() => { setDeleteItem(u); setShowDelete(true); }} className="bg-[var(--color-error)] text-white px-4 py-2 rounded-[8px] text-sm font-display font-bold border-none cursor-pointer flex items-center gap-1 transition-all hover:-translate-y-px hover:shadow-md tracking-wide">
                          <i className="bi bi-trash"></i> Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-[var(--color-divider)] bg-[var(--color-surface-soft)]">
              <span className="text-xs font-display text-[var(--color-text-muted)]">Halaman {page} dari {totalPages}</span>
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`min-w-[32px] px-2.5 py-1.5 rounded-[6px] text-xs font-display font-bold border-none cursor-pointer transition-all tracking-wide ${
                      p === page
                        ? "bg-[var(--color-primary)] text-[var(--color-dark)]"
                        : "bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)]"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-16 card p-12">
          <div className="w-20 h-20 mx-auto mb-6 bg-[var(--color-surface-soft)] rounded-full flex items-center justify-center text-3xl text-[var(--color-text-muted)]">
            <i className="bi bi-people"></i>
          </div>
          <h3 className="font-display font-bold text-xl text-[var(--color-text-primary)] mb-2 tracking-wide">Belum Ada User</h3>
          <p className="text-[var(--color-text-secondary)] mb-6 font-display tracking-wide">Belum ada pengguna yang terdaftar.</p>
          <button onClick={() => { setShowAdd(true); setFormEmail(""); setFormPassword(""); setFormRole("user"); }} className="btn-primary text-sm">
            <i className="bi bi-person-plus"></i> Tambah User Pertama
          </button>
        </div>
      )}

      <UserModal show={showAdd} onClose={() => setShowAdd(false)} title="Tambah User Baru" onSubmit={handleAdd} submitLabel="Simpan User" email={formEmail} password={formPassword} role={formRole} onEmailChange={setFormEmail} onPasswordChange={setFormPassword} onRoleChange={setFormRole} showPassword />
      <UserModal show={showEdit} onClose={() => { setShowEdit(false); setFormPassword(""); }} title="Edit Data User" onSubmit={handleEdit} submitLabel="Simpan Perubahan" email={formEmail} password={formPassword} role={formRole} onEmailChange={setFormEmail} onPasswordChange={setFormPassword} onRoleChange={setFormRole} showPassword={false} />

      {showDelete && deleteItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="bg-[var(--color-surface)] rounded-2xl max-w-md w-11/12 shadow-xl border border-[var(--color-border)]">
            <div className="bg-[var(--color-hero-bg)] text-[var(--color-hero-text)] px-8 py-5 rounded-t-2xl">
              <h5 className="font-display font-bold flex items-center gap-2 tracking-wide"><i className="bi bi-exclamation-triangle"></i> Konfirmasi Hapus User</h5>
            </div>
            <div className="p-8">
              <p className="text-[var(--color-text-secondary)] mb-4 font-display">Apakah Anda yakin ingin menghapus user berikut?</p>
              <div className="bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 rounded-[10px] p-4 mb-4">
                <strong className="text-[var(--color-text-primary)] font-display">{deleteItem.email}</strong>
              </div>
              <p className="text-sm text-[var(--color-text-muted)] font-display">Data penulis dan artikel terkait akan ikut terhapus.</p>
            </div>
            <div className="flex justify-end gap-3 px-8 py-5 border-t border-[var(--color-divider)]">
              <button onClick={() => setShowDelete(false)} className="btn-secondary text-sm px-6 py-3">Batal</button>
              <button onClick={handleDelete} className="btn-danger text-sm px-6 py-3"><i className="bi bi-trash"></i> Hapus User</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function UserModal({ show, onClose, title, onSubmit, submitLabel, email, password, role, onEmailChange, onPasswordChange, onRoleChange, showPassword }: {
  show: boolean; onClose: () => void; title: string; onSubmit: (e: React.FormEvent) => void; submitLabel: string;
  email: string; password: string; role: string; onEmailChange: (v: string) => void; onPasswordChange: (v: string) => void; onRoleChange: (v: string) => void; showPassword: boolean;
}) {
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
      <div className="bg-[var(--color-surface)] rounded-2xl max-w-md w-11/12 shadow-xl border border-[var(--color-border)]">
        <div className="bg-[var(--color-hero-bg)] text-[var(--color-hero-text)] px-8 py-5 rounded-t-2xl">
          <h5 className="font-display font-bold tracking-wide">{title}</h5>
        </div>
        <form onSubmit={onSubmit}>
          <div className="p-8">
            <div className="mb-4">
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Email</label>
              <div className="flex">
                <span className="inline-flex items-center px-4 bg-[var(--color-surface-soft)] border border-r-0 border-[var(--color-border)] rounded-l-[10px] text-sm text-[var(--color-text-muted)]"><i className="bi bi-envelope"></i></span>
                <input type="email" value={email} onChange={(e) => onEmailChange(e.target.value)} required placeholder="user@example.com" className="flex-1 px-4 py-3 border border-[var(--color-border)] rounded-r-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all" />
              </div>
            </div>
            <div className="mb-4">
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Password {!showPassword && <span className="text-[var(--color-text-muted)] font-normal">(kosongkan jika tidak diganti)</span>}</label>
              <div className="flex">
                <span className="inline-flex items-center px-4 bg-[var(--color-surface-soft)] border border-r-0 border-[var(--color-border)] rounded-l-[10px] text-sm text-[var(--color-text-muted)]"><i className="bi bi-lock"></i></span>
                <input type="password" value={password} onChange={(e) => onPasswordChange(e.target.value)} required={showPassword} placeholder={showPassword ? "Password" : "Biarkan kosong"} className="flex-1 px-4 py-3 border border-[var(--color-border)] rounded-r-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all" />
              </div>
            </div>
            <div>
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Role</label>
              <div className="flex">
                <span className="inline-flex items-center px-4 bg-[var(--color-surface-soft)] border border-r-0 border-[var(--color-border)] rounded-l-[10px] text-sm text-[var(--color-text-muted)]"><i className="bi bi-shield"></i></span>
                <select value={role} onChange={(e) => onRoleChange(e.target.value)} className="flex-1 px-4 py-3 border border-[var(--color-border)] rounded-r-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all">
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3 px-8 py-5 border-t border-[var(--color-divider)]">
            <button type="button" onClick={onClose} className="btn-secondary text-sm px-6 py-3">Batal</button>
            <button type="submit" className="btn-primary text-sm px-6 py-3"><i className="bi bi-check-circle"></i> {submitLabel}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
