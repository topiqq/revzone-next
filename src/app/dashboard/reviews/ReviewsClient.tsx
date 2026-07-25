"use client";

import { useState } from "react";

type Review = {
  id: number;
  namaMobil: string;
  spesifikasi: string;
  skor: number;
  verdict: string;
  gambar: string | null;
};

export default function ReviewsClient({ initialData }: { initialData: Review[] }) {
  const [reviewList, setReviewList] = useState(initialData);
  const [page, setPage] = useState(1);
  const perPage = 10;
  const totalPages = Math.ceil(reviewList.length / perPage);
  const paginatedData = reviewList.slice((page - 1) * perPage, page * perPage);
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [editItem, setEditItem] = useState<Review | null>(null);
  const [deleteItem, setDeleteItem] = useState<Review | null>(null);
  const [formNamaMobil, setFormNamaMobil] = useState("");
  const [formSpesifikasi, setFormSpesifikasi] = useState("");
  const [formSkor, setFormSkor] = useState("");
  const [formVerdict, setFormVerdict] = useState("");
  const [formGambar, setFormGambar] = useState("");
  const [notification, setNotification] = useState<{ type: string; message: string } | null>(null);

  const showNotif = (type: string, message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const resetForm = () => {
    setFormNamaMobil("");
    setFormSpesifikasi("");
    setFormSkor("");
    setFormVerdict("");
    setFormGambar("");
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ namaMobil: formNamaMobil, spesifikasi: formSpesifikasi, skor: parseInt(formSkor), verdict: formVerdict, gambar: formGambar || null }),
    });
    const data = await res.json();
    if (res.ok) {
      setReviewList([data.review, ...reviewList]);
      setShowAdd(false);
      resetForm();
      showNotif("success", "Review berhasil ditambahkan");
    } else {
      showNotif("danger", data.message || "Gagal menambah review");
    }
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editItem) return;
    const res = await fetch("/api/reviews", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editItem.id, namaMobil: formNamaMobil, spesifikasi: formSpesifikasi, skor: parseInt(formSkor), verdict: formVerdict, gambar: formGambar || null }),
    });
    if (res.ok) {
      setReviewList(reviewList.map((r) => (r.id === editItem.id ? { ...r, namaMobil: formNamaMobil, spesifikasi: formSpesifikasi, skor: parseInt(formSkor), verdict: formVerdict, gambar: formGambar || null } : r)));
      setShowEdit(false);
      setEditItem(null);
      showNotif("success", "Review berhasil diubah");
    } else {
      showNotif("danger", "Gagal mengubah review");
    }
  };

  const handleDelete = async () => {
    if (!deleteItem) return;
    const res = await fetch("/api/reviews", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: deleteItem.id }),
    });
    if (res.ok) {
      setReviewList(reviewList.filter((r) => r.id !== deleteItem.id));
      setShowDelete(false);
      setDeleteItem(null);
      showNotif("success", "Review berhasil dihapus");
    } else {
      showNotif("danger", "Gagal menghapus review");
    }
  };

  const openEdit = (r: Review) => {
    setEditItem(r);
    setFormNamaMobil(r.namaMobil);
    setFormSpesifikasi(r.spesifikasi);
    setFormSkor(String(r.skor));
    setFormVerdict(r.verdict);
    setFormGambar(r.gambar || "");
    setShowEdit(true);
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl text-[var(--color-text-primary)] mb-2 tracking-wide">Manajemen Review</h1>
        <p className="text-[var(--color-text-secondary)]">Kelola review dan ulasan mobil untuk ditampilkan di halaman utama.</p>
        <nav className="mt-4">
          <ol className="flex list-none p-0 text-sm font-display tracking-wide">
            <li className="text-[var(--color-text-muted)]"><a href="/dashboard" className="text-[var(--color-text-muted)] no-underline hover:text-[var(--color-primary)]">Dashboard</a></li>
            <li className="mx-2 text-[var(--color-text-muted)]">→</li>
            <li className="text-[var(--color-text-secondary)]">Reviews</li>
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
        <button onClick={() => { setShowAdd(true); resetForm(); }} className="btn-primary text-sm">
          <i className="bi bi-plus-circle"></i> Tambah Review Baru
        </button>
        <span className="text-[var(--color-text-muted)] font-display tracking-wide">Total: {reviewList.length} review</span>
      </div>

      {reviewList.length > 0 ? (
        <div className="card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--color-surface-soft)] text-[var(--color-text-secondary)] text-xs uppercase tracking-wider font-display">
                  <th className="text-left px-6 py-4 font-bold">NO</th>
                  <th className="text-left px-6 py-4 font-bold">Nama Mobil</th>
                  <th className="text-left px-6 py-4 font-bold">Spesifikasi</th>
                  <th className="text-center px-6 py-4 font-bold">Skor</th>
                  <th className="text-left px-6 py-4 font-bold">Verdict</th>
                  <th className="text-right px-6 py-4 font-bold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((r, index) => (
                  <tr key={r.id} className="border-b border-[var(--color-divider)] hover:bg-[var(--color-surface-soft)] transition-colors">
                    <td className="px-6 py-4 font-display text-[var(--color-text-muted)]">{(page - 1) * perPage + index + 1}</td>
                    <td className="px-6 py-4 font-display font-semibold text-[var(--color-text-primary)] tracking-wide">{r.namaMobil}</td>
                    <td className="px-6 py-4 text-[var(--color-text-secondary)] max-w-[280px] truncate">{r.spesifikasi}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-mono-stat text-sm font-bold ${
                        r.skor >= 90 ? "bg-[var(--color-primary)]/20 text-[var(--color-primary)]" :
                        r.skor >= 70 ? "bg-yellow-400/20 text-yellow-400" :
                        "bg-red-500/20 text-red-500"
                      }`}>
                        {r.skor}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-display text-[var(--color-text-secondary)]">{r.verdict}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openEdit(r)} className="bg-[var(--color-success)] text-white px-4 py-2 rounded-[8px] text-sm font-display font-bold border-none cursor-pointer flex items-center gap-1 transition-all hover:-translate-y-px hover:shadow-md tracking-wide">
                          <i className="bi bi-pencil"></i> Edit
                        </button>
                        <button onClick={() => { setDeleteItem(r); setShowDelete(true); }} className="bg-[var(--color-error)] text-white px-4 py-2 rounded-[8px] text-sm font-display font-bold border-none cursor-pointer flex items-center gap-1 transition-all hover:-translate-y-px hover:shadow-md tracking-wide">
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
            <i className="bi bi-star"></i>
          </div>
          <h3 className="font-display font-bold text-xl text-[var(--color-text-primary)] mb-2 tracking-wide">Belum Ada Review</h3>
          <p className="text-[var(--color-text-secondary)] mb-6 font-display tracking-wide">Tambahkan review mobil untuk ditampilkan di halaman utama.</p>
          <button onClick={() => { setShowAdd(true); resetForm(); }} className="btn-primary text-sm">
            <i className="bi bi-plus-circle"></i> Tambah Review Pertama
          </button>
        </div>
      )}

      <ReviewModal
        show={showAdd}
        onClose={() => setShowAdd(false)}
        title="Tambah Review Baru"
        onSubmit={handleAdd}
        submitLabel="Simpan Review"
        namaMobil={formNamaMobil}
        spesifikasi={formSpesifikasi}
        skor={formSkor}
        verdict={formVerdict}
        gambar={formGambar}
        onNamaMobilChange={setFormNamaMobil}
        onSpesifikasiChange={setFormSpesifikasi}
        onSkorChange={setFormSkor}
        onVerdictChange={setFormVerdict}
        onGambarChange={setFormGambar}
      />
      <ReviewModal
        show={showEdit}
        onClose={() => setShowEdit(false)}
        title="Edit Review"
        onSubmit={handleEdit}
        submitLabel="Simpan Perubahan"
        namaMobil={formNamaMobil}
        spesifikasi={formSpesifikasi}
        skor={formSkor}
        verdict={formVerdict}
        gambar={formGambar}
        onNamaMobilChange={setFormNamaMobil}
        onSpesifikasiChange={setFormSpesifikasi}
        onSkorChange={setFormSkor}
        onVerdictChange={setFormVerdict}
        onGambarChange={setFormGambar}
      />

      {showDelete && deleteItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="bg-[var(--color-surface)] rounded-2xl max-w-md w-11/12 shadow-xl border border-[var(--color-border)]">
            <div className="bg-[var(--color-hero-bg)] text-[var(--color-hero-text)] px-8 py-5 rounded-t-2xl">
              <h5 className="font-display font-bold flex items-center gap-2 tracking-wide"><i className="bi bi-exclamation-triangle"></i> Konfirmasi Hapus Review</h5>
            </div>
            <div className="p-8">
              <p className="text-[var(--color-text-secondary)] mb-4 font-display">Apakah Anda yakin ingin menghapus review berikut?</p>
              <div className="bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 rounded-[10px] p-4 mb-4">
                <strong className="text-[var(--color-text-primary)] font-display">{deleteItem.namaMobil}</strong>
              </div>
            </div>
            <div className="flex justify-end gap-3 px-8 py-5 border-t border-[var(--color-divider)]">
              <button onClick={() => setShowDelete(false)} className="btn-secondary text-sm px-6 py-3">Batal</button>
              <button onClick={handleDelete} className="btn-danger text-sm px-6 py-3"><i className="bi bi-trash"></i> Hapus Review</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function ReviewModal({
  show, onClose, title, onSubmit, submitLabel,
  namaMobil, spesifikasi, skor, verdict, gambar,
  onNamaMobilChange, onSpesifikasiChange, onSkorChange, onVerdictChange, onGambarChange,
}: {
  show: boolean; onClose: () => void; title: string; onSubmit: (e: React.FormEvent) => void; submitLabel: string;
  namaMobil: string; spesifikasi: string; skor: string; verdict: string; gambar: string;
  onNamaMobilChange: (v: string) => void; onSpesifikasiChange: (v: string) => void; onSkorChange: (v: string) => void; onVerdictChange: (v: string) => void; onGambarChange: (v: string) => void;
}) {
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
      <div className="bg-[var(--color-surface)] rounded-2xl max-w-lg w-11/12 shadow-xl border border-[var(--color-border)]">
        <div className="bg-[var(--color-hero-bg)] text-[var(--color-hero-text)] px-8 py-5 rounded-t-2xl">
          <h5 className="font-display font-bold tracking-wide">{title}</h5>
        </div>
        <form onSubmit={onSubmit}>
          <div className="p-8 space-y-4 max-h-[60vh] overflow-y-auto">
            <div>
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Nama Mobil</label>
              <input type="text" value={namaMobil} onChange={(e) => onNamaMobilChange(e.target.value)} required placeholder="Contoh: GT-Series Track Coupe" className="w-full px-4 py-3 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all" />
            </div>
            <div>
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Spesifikasi</label>
              <input type="text" value={spesifikasi} onChange={(e) => onSpesifikasiChange(e.target.value)} required placeholder="Contoh: Rear-wheel · 3.9L Twin-Turbo · 510 HP" className="w-full px-4 py-3 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Skor (0-100)</label>
                <input type="number" min="0" max="100" value={skor} onChange={(e) => onSkorChange(e.target.value)} required placeholder="94" className="w-full px-4 py-3 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all" />
              </div>
              <div>
                <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Verdict</label>
                <input type="text" value={verdict} onChange={(e) => onVerdictChange(e.target.value)} required placeholder="Track Weapon" className="w-full px-4 py-3 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all" />
              </div>
            </div>
            <div>
              <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-2 block tracking-wide">Nama Gambar (opsional)</label>
              <input type="text" value={gambar} onChange={(e) => onGambarChange(e.target.value)} placeholder="nama-file.jpg" className="w-full px-4 py-3 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all" />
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
