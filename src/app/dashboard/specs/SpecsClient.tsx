"use client";

import { useState } from "react";

type Spec = {
  id: number;
  merek: string;
  model: string;
  tahun: number | null;
  mesin: string | null;
  tenaga: string | null;
  torsi: string | null;
  transmisi: string | null;
  penggerak: string | null;
  topSpeed: string | null;
  akselerasi: string | null;
  harga: string | null;
  gambar: string | null;
};

const defaultForm = {
  merek: "", model: "", tahun: "", mesin: "", tenaga: "", torsi: "",
  transmisi: "", penggerak: "", topSpeed: "", akselerasi: "", harga: "", gambar: "",
};

export default function SpecsClient({ initialData }: { initialData: Spec[] }) {
  const [list, setList] = useState(initialData);
  const [page, setPage] = useState(1);
  const perPage = 10;
  const totalPages = Math.ceil(list.length / perPage);
  const paginated = list.slice((page - 1) * perPage, page * perPage);
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [editItem, setEditItem] = useState<Spec | null>(null);
  const [deleteItem, setDeleteItem] = useState<Spec | null>(null);
  const [form, setForm] = useState(defaultForm);
  const [notification, setNotification] = useState<{ type: string; message: string } | null>(null);

  const showNotif = (type: string, message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const resetForm = () => setForm(defaultForm);
  const f = (k: string) => form[k as keyof typeof form];
  const setF = (k: string, v: string) => setForm({ ...form, [k]: v });

  const toPayload = () => ({
    merek: f("merek"), model: f("model"), tahun: f("tahun") ? Number(f("tahun")) : null,
    mesin: f("mesin") || null, tenaga: f("tenaga") || null, torsi: f("torsi") || null,
    transmisi: f("transmisi") || null, penggerak: f("penggerak") || null,
    topSpeed: f("topSpeed") || null, akselerasi: f("akselerasi") || null,
    harga: f("harga") || null, gambar: f("gambar") || null,
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/specs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(toPayload()) });
    const data = await res.json();
    if (res.ok) { setList([data.spec, ...list]); setShowAdd(false); resetForm(); showNotif("success", "Spesifikasi berhasil ditambahkan"); }
    else { showNotif("danger", data.message || "Gagal menambah"); }
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editItem) return;
    const res = await fetch("/api/specs", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editItem.id, ...toPayload() }) });
    if (res.ok) {
      const data = await res.json();
      setList(list.map((s) => (s.id === editItem.id ? data.spec : s)));
      setShowEdit(false); setEditItem(null); showNotif("success", "Spesifikasi berhasil diubah");
    } else { showNotif("danger", "Gagal mengubah"); }
  };

  const handleDelete = async () => {
    if (!deleteItem) return;
    const res = await fetch("/api/specs", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: deleteItem.id }) });
    if (res.ok) { setList(list.filter((s) => s.id !== deleteItem.id)); setShowDelete(false); setDeleteItem(null); showNotif("success", "Spesifikasi berhasil dihapus"); }
    else { showNotif("danger", "Gagal menghapus"); }
  };

  const openEdit = (s: Spec) => {
    setEditItem(s);
    setForm({ merek: s.merek, model: s.model, tahun: String(s.tahun || ""), mesin: s.mesin || "", tenaga: s.tenaga || "", torsi: s.torsi || "", transmisi: s.transmisi || "", penggerak: s.penggerak || "", topSpeed: s.topSpeed || "", akselerasi: s.akselerasi || "", harga: s.harga || "", gambar: s.gambar || "" });
    setShowEdit(true);
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl text-[var(--color-text-primary)] mb-2 tracking-wide">Manajemen Spesifikasi Mobil</h1>
        <p className="text-[var(--color-text-secondary)]">Database spesifikasi teknis mobil.</p>
        <nav className="mt-4">
          <ol className="flex list-none p-0 text-sm font-display tracking-wide">
            <li className="text-[var(--color-text-muted)]"><a href="/dashboard" className="text-[var(--color-text-muted)] no-underline hover:text-[var(--color-primary)]">Dashboard</a></li>
            <li className="mx-2 text-[var(--color-text-muted)]">→</li>
            <li className="text-[var(--color-text-secondary)]">Specs Mobil</li>
          </ol>
        </nav>
      </div>

      {notification && (
        <div className={`p-4 rounded-[10px] mb-6 font-display font-bold text-sm flex items-center gap-3 tracking-wide ${notification.type === "success" ? "bg-[var(--color-success)] text-white" : "bg-[var(--color-error)] text-white"}`}>
          <i className={`bi ${notification.type === "success" ? "bi-check-circle" : "bi-exclamation-triangle"}`}></i> {notification.message}
        </div>
      )}

      <div className="flex justify-between items-center mb-8">
        <button onClick={() => { setShowAdd(true); resetForm(); }} className="btn-primary text-sm"><i className="bi bi-plus-circle"></i> Tambah Specs Baru</button>
        <span className="text-[var(--color-text-muted)] font-display tracking-wide">Total: {list.length} specs</span>
      </div>

      {list.length > 0 ? (
        <div className="card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--color-surface-soft)] text-[var(--color-text-secondary)] text-xs uppercase tracking-wider font-display">
                  <th className="text-left px-4 py-4 font-bold">#</th>
                  <th className="text-left px-4 py-4 font-bold">Merek</th>
                  <th className="text-left px-4 py-4 font-bold">Model</th>
                  <th className="text-center px-4 py-4 font-bold">Tahun</th>
                  <th className="text-left px-4 py-4 font-bold">Mesin</th>
                  <th className="text-left px-4 py-4 font-bold">Tenaga</th>
                  <th className="text-right px-4 py-4 font-bold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((s, i) => (
                  <tr key={s.id} className="border-b border-[var(--color-divider)] hover:bg-[var(--color-surface-soft)] transition-colors">
                    <td className="px-4 py-4 font-display text-[var(--color-text-muted)]">{(page - 1) * perPage + i + 1}</td>
                    <td className="px-4 py-4 font-display font-bold text-[var(--color-text-primary)]">{s.merek}</td>
                    <td className="px-4 py-4 font-display text-[var(--color-text-primary)]">{s.model}</td>
                    <td className="px-4 py-4 text-center font-display text-[var(--color-text-secondary)]">{s.tahun || "-"}</td>
                    <td className="px-4 py-4 text-[var(--color-text-secondary)] max-w-[200px] truncate">{s.mesin || "-"}</td>
                    <td className="px-4 py-4 text-[var(--color-text-secondary)]">{s.tenaga || "-"}</td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openEdit(s)} className="bg-[var(--color-success)] text-white px-3 py-2 rounded-[8px] text-sm font-display font-bold border-none cursor-pointer flex items-center gap-1 hover:-translate-y-px hover:shadow-md transition-all tracking-wide"><i className="bi bi-pencil"></i> Edit</button>
                        <button onClick={() => { setDeleteItem(s); setShowDelete(true); }} className="bg-[var(--color-error)] text-white px-3 py-2 rounded-[8px] text-sm font-display font-bold border-none cursor-pointer flex items-center gap-1 hover:-translate-y-px hover:shadow-md transition-all tracking-wide"><i className="bi bi-trash"></i> Hapus</button>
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
                  <button key={p} onClick={() => setPage(p)} className={`min-w-[32px] px-2.5 py-1.5 rounded-[6px] text-xs font-display font-bold border-none cursor-pointer transition-all tracking-wide ${p === page ? "bg-[var(--color-primary)] text-[var(--color-dark)]" : "bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)]"}`}>{p}</button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-16 card p-12">
          <div className="w-20 h-20 mx-auto mb-6 bg-[var(--color-surface-soft)] rounded-full flex items-center justify-center text-3xl text-[var(--color-text-muted)]"><i className="bi bi-car-front"></i></div>
          <h3 className="font-display font-bold text-xl text-[var(--color-text-primary)] mb-2 tracking-wide">Belum Ada Data Specs</h3>
          <p className="text-[var(--color-text-secondary)] mb-6 font-display tracking-wide">Tambahkan spesifikasi mobil untuk database.</p>
          <button onClick={() => { setShowAdd(true); resetForm(); }} className="btn-primary text-sm"><i className="bi bi-plus-circle"></i> Tambah Specs Pertama</button>
        </div>
      )}

      <SpecModal show={showAdd} onClose={() => setShowAdd(false)} title="Tambah Specs Mobil" onSubmit={handleAdd} submitLabel="Simpan Specs" form={form} setF={setF} />
      <SpecModal show={showEdit} onClose={() => setShowEdit(false)} title="Edit Specs Mobil" onSubmit={handleEdit} submitLabel="Simpan Perubahan" form={form} setF={setF} />

      {showDelete && deleteItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="bg-[var(--color-surface)] rounded-2xl max-w-md w-11/12 shadow-xl border border-[var(--color-border)]">
            <div className="bg-[var(--color-hero-bg)] text-[var(--color-hero-text)] px-8 py-5 rounded-t-2xl">
              <h5 className="font-display font-bold flex items-center gap-2 tracking-wide"><i className="bi bi-exclamation-triangle"></i> Konfirmasi Hapus</h5>
            </div>
            <div className="p-8">
              <p className="text-[var(--color-text-secondary)] mb-4 font-display">Hapus spesifikasi berikut?</p>
              <div className="bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 rounded-[10px] p-4 mb-4">
                <strong className="text-[var(--color-text-primary)] font-display">{deleteItem.merek} {deleteItem.model}</strong>
              </div>
            </div>
            <div className="flex justify-end gap-3 px-8 py-5 border-t border-[var(--color-divider)]">
              <button onClick={() => setShowDelete(false)} className="btn-secondary text-sm px-6 py-3">Batal</button>
              <button onClick={handleDelete} className="btn-danger text-sm px-6 py-3"><i className="bi bi-trash"></i> Hapus</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function SpecModal({ show, onClose, title, onSubmit, submitLabel, form, setF }: {
  show: boolean; onClose: () => void; title: string; onSubmit: (e: React.FormEvent) => void; submitLabel: string;
  form: Record<string, string>; setF: (k: string, v: string) => void;
}) {
  if (!show) return null;
  const fields = [
    { key: "merek", label: "Merek", placeholder: "Toyota", colSpan: 1 },
    { key: "model", label: "Model", placeholder: "GR Supra", colSpan: 1 },
    { key: "tahun", label: "Tahun", placeholder: "2024", colSpan: 1 },
    { key: "harga", label: "Harga", placeholder: "Rp 2.000.000.000", colSpan: 1 },
    { key: "mesin", label: "Mesin", placeholder: "3.0L Inline-6 Turbo", colSpan: 2 },
    { key: "tenaga", label: "Tenaga", placeholder: "382 HP", colSpan: 1 },
    { key: "torsi", label: "Torsi", placeholder: "500 Nm", colSpan: 1 },
    { key: "transmisi", label: "Transmisi", placeholder: "8-Speed Automatic", colSpan: 1 },
    { key: "penggerak", label: "Penggerak", placeholder: "RWD", colSpan: 1 },
    { key: "topSpeed", label: "Top Speed", placeholder: "250 km/h", colSpan: 1 },
    { key: "akselerasi", label: "Akselerasi (0-100)", placeholder: "4.1 detik", colSpan: 1 },
    { key: "gambar", label: "Gambar", placeholder: "nama-file.jpg", colSpan: 2 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
      <div className="bg-[var(--color-surface)] rounded-2xl max-w-2xl w-11/12 shadow-xl border border-[var(--color-border)] max-h-[90vh] flex flex-col">
        <div className="bg-[var(--color-hero-bg)] text-[var(--color-hero-text)] px-8 py-5 rounded-t-2xl shrink-0">
          <h5 className="font-display font-bold tracking-wide">{title}</h5>
        </div>
        <form onSubmit={onSubmit} className="flex flex-col min-h-0">
          <div className="p-8 overflow-y-auto grid grid-cols-2 gap-x-4 gap-y-4">
            {fields.map((f) => (
              <div key={f.key} style={{ gridColumn: f.colSpan === 2 ? "span 2" : "span 1" }}>
                <label className="font-display font-bold text-[var(--color-text-primary)] text-sm mb-1.5 block tracking-wide">{f.label}</label>
                <input type="text" value={form[f.key] || ""} onChange={(e) => setF(f.key, e.target.value)} placeholder={f.placeholder} className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] transition-all" />
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-3 px-8 py-5 border-t border-[var(--color-divider)] shrink-0">
            <button type="button" onClick={onClose} className="btn-secondary text-sm px-6 py-3">Batal</button>
            <button type="submit" className="btn-primary text-sm px-6 py-3"><i className="bi bi-check-circle"></i> {submitLabel}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
