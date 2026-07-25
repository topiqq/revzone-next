"use client";

import { useState } from "react";

type Penulis = {
  id: number;
  username: string;
  namaLengkap: string;
  bio: string | null;
  avatar: string | null;
};

export default function PenulisClient({ initialData }: { initialData: Penulis[] }) {
  const [penulisList, setPenulisList] = useState(initialData);
  const [page, setPage] = useState(1);
  const perPage = 10;
  const totalPages = Math.ceil(penulisList.length / perPage);
  const paginatedData = penulisList.slice((page - 1) * perPage, page * perPage);
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [editItem, setEditItem] = useState<Penulis | null>(null);
  const [deleteItem, setDeleteItem] = useState<Penulis | null>(null);
  const [formUsername, setFormUsername] = useState("");
  const [formNama, setFormNama] = useState("");
  const [formBio, setFormBio] = useState("");
  const [formAvatar, setFormAvatar] = useState("");
  const [notification, setNotification] = useState<{ type: string; message: string } | null>(null);

  const showNotif = (type: string, message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/penulis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: formUsername, namaLengkap: formNama, bio: formBio || null, avatar: formAvatar || null }),
    });
    const data = await res.json();
    if (res.ok) {
      setPenulisList([...penulisList, data.penulis]);
      setShowAdd(false);
      setFormUsername("");
      setFormNama("");
      showNotif("success", "Penulis berhasil ditambahkan");
    } else {
      showNotif("danger", data.message || "Gagal menambah penulis");
    }
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editItem) return;
    const res = await fetch("/api/penulis", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editItem.id, username: formUsername, namaLengkap: formNama, bio: formBio || null, avatar: formAvatar || null }),
    });
    const data = await res.json();
    if (res.ok) {
      setPenulisList(penulisList.map((p) => (p.id === editItem.id ? data.penulis : p)));
      setShowEdit(false);
      setEditItem(null);
      showNotif("success", "Penulis berhasil diubah");
    } else {
      showNotif("danger", data.message || "Gagal mengubah penulis");
    }
  };

  const handleDelete = async () => {
    if (!deleteItem) return;
    const res = await fetch("/api/penulis", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: deleteItem.id }),
    });
    if (res.ok) {
      setPenulisList(penulisList.filter((p) => p.id !== deleteItem.id));
      setShowDelete(false);
      setDeleteItem(null);
      showNotif("success", "Penulis berhasil dihapus");
    } else {
      showNotif("danger", "Gagal menghapus penulis");
    }
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl text-[var(--color-text-primary)] mb-2 tracking-wide">Manajemen Penulis</h1>
        <p className="text-[var(--color-text-secondary)]">Kelola penulis dan kontributor yang dapat membuat artikel di website Anda.</p>
        <nav className="mt-4">
          <ol className="flex list-none p-0 text-sm font-display tracking-wide">
            <li className="text-[var(--color-text-muted)]"><a href="/dashboard" className="text-[var(--color-text-muted)] no-underline hover:text-[var(--color-primary)]">Dashboard</a></li>
            <li className="mx-2 text-[var(--color-text-muted)]">→</li>
            <li className="text-[var(--color-text-secondary)]">Penulis</li>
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
        <button onClick={() => { setShowAdd(true); setFormUsername(""); setFormNama(""); setFormBio(""); setFormAvatar(""); }} className="btn-primary text-sm">
          <i className="bi bi-person-plus"></i> Tambah Penulis Baru
        </button>
        <span className="text-[var(--color-text-muted)] font-display tracking-wide">Total: {penulisList.length} penulis</span>
      </div>

      {penulisList.length > 0 ? (
        <div className="card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--color-surface-soft)] text-[var(--color-text-secondary)] text-xs uppercase tracking-wider font-display">
                  <th className="text-left px-6 py-4 font-bold">ID</th>
                  <th className="text-left px-6 py-4 font-bold">Nama Lengkap</th>
                  <th className="text-left px-6 py-4 font-bold">Username</th>
                  <th className="text-right px-6 py-4 font-bold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((p, index) => (
                  <tr key={p.id} className="border-b border-[var(--color-divider)] hover:bg-[var(--color-surface-soft)] transition-colors">
                    <td className="px-6 py-4 font-display text-[var(--color-text-muted)]">{(page - 1) * perPage + index + 1}</td>
                    <td className="px-6 py-4 font-display font-semibold text-[var(--color-text-primary)] tracking-wide">{p.namaLengkap}</td>
                    <td className="px-6 py-4 font-display text-[var(--color-text-secondary)]">@{p.username}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => { setEditItem(p); setFormUsername(p.username); setFormNama(p.namaLengkap); setFormBio(p.bio || ""); setFormAvatar(p.avatar || ""); setShowEdit(true); }} className="bg-[var(--color-success)] text-white px-4 py-2 rounded-[8px] text-sm font-display font-bold border-none cursor-pointer flex items-center gap-1 transition-all hover:-translate-y-px hover:shadow-md tracking-wide">
                          <i className="bi bi-pencil"></i> Edit
                        </button>
                        <button onClick={() => { setDeleteItem(p); setShowDelete(true); }} className="bg-[var(--color-error)] text-white px-4 py-2 rounded-[8px] text-sm font-display font-bold border-none cursor-pointer flex items-center gap-1 transition-all hover:-translate-y-px hover:shadow-md tracking-wide">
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
            <i className="bi bi-person-circle"></i>
          </div>
          <h3 className="font-display font-bold text-xl text-[var(--color-text-primary)] mb-2 tracking-wide">Belum Ada Penulis</h3>
          <p className="text-[var(--color-text-secondary)] mb-6 font-display tracking-wide">Mulai dengan menambahkan penulis pertama untuk dapat membuat dan mengelola artikel.</p>
          <button onClick={() => { setShowAdd(true); setFormUsername(""); setFormNama(""); setFormBio(""); setFormAvatar(""); }} className="btn-primary text-sm">
            <i className="bi bi-person-plus"></i> Tambah Penulis Pertama
          </button>
        </div>
      )}

      <PenulisModal show={showAdd} onClose={() => setShowAdd(false)} title="Tambah Penulis Baru" onSubmit={handleAdd} submitLabel="Simpan Penulis" username={formUsername} nama={formNama} bio={formBio} avatar={formAvatar} onUsernameChange={setFormUsername} onNamaChange={setFormNama} onBioChange={setFormBio} onAvatarChange={setFormAvatar} />
      <PenulisModal show={showEdit} onClose={() => setShowEdit(false)} title="Edit Data Penulis" onSubmit={handleEdit} submitLabel="Simpan Perubahan" username={formUsername} nama={formNama} bio={formBio} avatar={formAvatar} onUsernameChange={setFormUsername} onNamaChange={setFormNama} onBioChange={setFormBio} onAvatarChange={setFormAvatar} />

      {showDelete && deleteItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="bg-[var(--color-surface)] rounded-2xl max-w-md w-11/12 shadow-xl border border-[var(--color-border)]">
            <div className="bg-[var(--color-hero-bg)] text-[var(--color-hero-text)] px-8 py-5 rounded-t-2xl">
              <h5 className="font-display font-bold flex items-center gap-2 tracking-wide"><i className="bi bi-exclamation-triangle"></i> Konfirmasi Hapus Penulis</h5>
            </div>
            <div className="p-8">
              <p className="text-[var(--color-text-secondary)] mb-4 font-display">Apakah Anda yakin ingin menghapus penulis berikut?</p>
              <div className="bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 rounded-[10px] p-4 mb-4">
                <strong className="text-[var(--color-text-primary)] font-display">{deleteItem.namaLengkap}</strong>
              </div>
              <p className="text-sm text-[var(--color-text-muted)] font-display">Tindakan ini tidak dapat dibatalkan dan akan mempengaruhi artikel yang ditulis oleh penulis ini.</p>
            </div>
            <div className="flex justify-end gap-3 px-8 py-5 border-t border-[var(--color-divider)]">
              <button onClick={() => setShowDelete(false)} className="btn-secondary text-sm px-6 py-3">Batal</button>
              <button onClick={handleDelete} className="btn-danger text-sm px-6 py-3"><i className="bi bi-trash"></i> Hapus Penulis</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function PenulisModal({ show, onClose, title, onSubmit, submitLabel, username, nama, bio, avatar, onUsernameChange, onNamaChange, onBioChange, onAvatarChange }: {
  show: boolean; onClose: () => void; title: string; onSubmit: (e: React.FormEvent) => void; submitLabel: string;
  username: string; nama: string; bio: string; avatar: string;
  onUsernameChange: (v: string) => void; onNamaChange: (v: string) => void; onBioChange: (v: string) => void; onAvatarChange: (v: string) => void;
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
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Username</label>
              <div className="flex">
                <span className="inline-flex items-center px-4 bg-[var(--color-surface-soft)] border border-r-0 border-[var(--color-border)] rounded-l-[10px] text-sm text-[var(--color-text-muted)]"><i className="bi bi-at"></i></span>
                <input type="text" value={username} onChange={(e) => onUsernameChange(e.target.value)} required placeholder="username_penulis" className="flex-1 px-4 py-3 border border-[var(--color-border)] rounded-r-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all" />
              </div>
            </div>
            <div className="mb-4">
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Nama Lengkap</label>
              <div className="flex">
                <span className="inline-flex items-center px-4 bg-[var(--color-surface-soft)] border border-r-0 border-[var(--color-border)] rounded-l-[10px] text-sm text-[var(--color-text-muted)]"><i className="bi bi-person"></i></span>
                <input type="text" value={nama} onChange={(e) => onNamaChange(e.target.value)} required placeholder="Nama lengkap penulis" className="flex-1 px-4 py-3 border border-[var(--color-border)] rounded-r-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all" />
              </div>
            </div>
            <div className="mb-4">
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Bio</label>
              <textarea value={bio} onChange={(e) => onBioChange(e.target.value)} placeholder="Tentang penulis (opsional)" rows={3} className="w-full px-4 py-3 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all resize-none" />
            </div>
            <div>
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Avatar</label>
              <input type="text" value={avatar} onChange={(e) => onAvatarChange(e.target.value)} placeholder="nama-file-avatar.jpg (opsional)" className="w-full px-4 py-3 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all" />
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
