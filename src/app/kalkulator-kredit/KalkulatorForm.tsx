"use client";

import { useState, useCallback, useMemo } from "react";

function formatRupiah(n: number): string {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);
}

type AmortRow = { bulan: number; angsuran: number; bunga: number; pokok: number; sisa: number };

export default function KalkulatorForm() {
  const [harga, setHarga] = useState(350000000);
  const [dpPersen, setDpPersen] = useState(25);
  const [tenor, setTenor] = useState(36);
  const [bunga, setBunga] = useState(6);
  const [showTable, setShowTable] = useState(false);

  const dp = Math.round(harga * dpPersen / 100);
  const pokokPinjaman = harga - dp;
  const bungaBulanan = bunga / 100 / 12;

  const cicilan = useMemo(() => {
    if (bungaBulanan === 0) return Math.round(pokokPinjaman / tenor);
    const r = bungaBulanan;
    const n = tenor;
    return Math.round(pokokPinjaman * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  }, [pokokPinjaman, bungaBulanan, tenor]);

  const totalBayar = cicilan * tenor;
  const totalBunga = totalBayar - pokokPinjaman;

  const amortisasi = useMemo<AmortRow[]>(() => {
    const rows: AmortRow[] = [];
    let sisa = pokokPinjaman;
    for (let i = 1; i <= tenor; i++) {
      const bungaBl = Math.round(sisa * bungaBulanan);
      const pokokBl = cicilan - bungaBl;
      sisa = Math.max(0, sisa - pokokBl);
      rows.push({ bulan: i, angsuran: cicilan, bunga: bungaBl, pokok: pokokBl, sisa: Math.round(sisa) });
    }
    return rows;
  }, [pokokPinjaman, cicilan, bungaBulanan, tenor]);

  const handleHargaChange = useCallback((v: number) => setHarga(Math.max(10000000, Math.min(10000000000, v))), []);
  const handleDpChange = useCallback((v: number) => setDpPersen(Math.max(0, Math.min(99, v))), []);
  const handleTenorChange = useCallback((v: number) => setTenor(Math.max(12, Math.min(96, v))), []);
  const handleBungaChange = useCallback((v: number) => setBunga(Math.max(0, Math.min(30, v))), []);

  const maxVisible = Math.min(tenor, 12);
  const visibleAmort = amortisasi.slice(0, maxVisible);
  const ratioCicilan = Math.min((cicilan / (harga / 60)) * 100, 100);

  return (
    <div className="max-w-[1400px] mx-auto px-8 py-12">
      <div className="mb-10">
        <h1 className="font-display font-bold text-4xl text-[var(--color-text-primary)] mb-3 tracking-wide">Kalkulator Kredit</h1>
        <p className="text-[var(--color-text-secondary)] max-w-[520px]">Simulasi cicilan kredit mobil/motor dengan bunga tetap (flat). Hasil bersifat estimasi.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8">
        {/* INPUTS */}
        <div className="card p-8 space-y-7">
          <div>
            <label className="font-display font-bold text-sm text-[var(--color-text-primary)] mb-2 block tracking-wide">Harga Kendaraan</label>
            <div className="flex items-center gap-4">
              <input type="range" min={10000000} max={1000000000} step={5000000} value={harga} onChange={(e) => handleHargaChange(Number(e.target.value))} className="flex-1 accent-[var(--color-primary)]" />
              <input type="text" value={formatRupiah(harga)} onChange={(e) => {
                const cleaned = e.target.value.replace(/[^\d]/g, "");
                if (cleaned) handleHargaChange(Number(cleaned));
              }} className="w-44 px-4 py-2.5 border border-[var(--color-border)] rounded-[10px] text-sm bg-[var(--color-surface-soft)] text-[var(--color-text-primary)] text-right font-mono-stat outline-none focus:border-[var(--color-primary)] transition-all" />
            </div>
          </div>

          <div>
            <label className="font-display font-bold text-sm text-[var(--color-text-primary)] mb-2 block tracking-wide">DP ({dpPersen}% = {formatRupiah(dp)})</label>
            <div className="flex items-center gap-4">
              <input type="range" min={0} max={80} step={1} value={dpPersen} onChange={(e) => handleDpChange(Number(e.target.value))} className="flex-1 accent-[var(--color-primary)]" />
              <span className="w-20 text-right font-mono-stat text-sm text-[var(--color-text-primary)]">{dpPersen}%</span>
            </div>
          </div>

          <div>
            <label className="font-display font-bold text-sm text-[var(--color-text-primary)] mb-2 block tracking-wide">Tenor ({tenor} Bulan)</label>
            <div className="flex items-center gap-4">
              <input type="range" min={12} max={84} step={1} value={tenor} onChange={(e) => handleTenorChange(Number(e.target.value))} className="flex-1 accent-[var(--color-primary)]" />
              <span className="w-20 text-right font-mono-stat text-sm text-[var(--color-text-primary)]">{tenor} bln</span>
            </div>
            <div className="flex justify-between text-[10px] font-display text-[var(--color-text-muted)] mt-1">
              <span>1 thn</span><span>2 thn</span><span>3 thn</span><span>4 thn</span><span>5 thn</span><span>6 thn</span><span>7 thn</span>
            </div>
          </div>

          <div>
            <label className="font-display font-bold text-sm text-[var(--color-text-primary)] mb-2 block tracking-wide">Bunga (% / tahun)</label>
            <div className="flex items-center gap-4">
              <input type="range" min={0} max={20} step={0.1} value={bunga} onChange={(e) => handleBungaChange(Number(e.target.value))} className="flex-1 accent-[var(--color-primary)]" />
              <span className="w-20 text-right font-mono-stat text-sm text-[var(--color-text-primary)]">{bunga}%</span>
            </div>
          </div>
        </div>

        {/* RESULTS */}
        <div className="card p-8 flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-xs tracking-[0.18em] uppercase text-[var(--color-primary)] mb-6">Hasil Simulasi</h3>

            <div className="text-center mb-8">
              <span className="text-[10px] font-display uppercase tracking-widest text-[var(--color-text-muted)]">Cicilan Per Bulan</span>
              <p className="font-mono-stat text-4xl font-bold text-[var(--color-text-primary)] mt-1">{formatRupiah(cicilan)}</p>
            </div>

            <div className="w-full h-2 bg-[var(--color-surface-soft)] rounded-full overflow-hidden mb-8">
              <div className="h-full bg-[var(--color-primary)] rounded-full transition-all duration-300" style={{ width: `${ratioCicilan}%` }}></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[var(--color-surface-soft)] rounded-[10px] p-4">
                <span className="text-[10px] font-display uppercase tracking-widest text-[var(--color-text-muted)]">Total Bunga</span>
                <p className="font-mono-stat text-lg font-bold text-[var(--color-text-primary)] mt-0.5">{formatRupiah(totalBunga)}</p>
              </div>
              <div className="bg-[var(--color-surface-soft)] rounded-[10px] p-4">
                <span className="text-[10px] font-display uppercase tracking-widest text-[var(--color-text-muted)]">Total Bayar</span>
                <p className="font-mono-stat text-lg font-bold text-[var(--color-text-primary)] mt-0.5">{formatRupiah(totalBayar)}</p>
              </div>
            </div>
          </div>

          <button onClick={() => setShowTable(!showTable)} className="btn-secondary text-sm mt-6 w-full">
            <i className={`bi ${showTable ? "bi-chevron-up" : "bi-table"}`}></i>
            {" "}{showTable ? "Sembunyikan" : "Lihat"} Tabel Amortisasi
          </button>
        </div>
      </div>

      {/* AMORTISASI TABLE */}
      {showTable && (
        <div className="card p-8 mt-8">
          <h3 className="font-display font-bold text-lg text-[var(--color-text-primary)] mb-4 tracking-wide">Tabel Amortisasi (12 bulan pertama)</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[var(--color-surface-soft)] text-[var(--color-text-secondary)] text-xs uppercase tracking-wider font-display">
                  <th className="text-left px-4 py-3 font-bold">Bulan</th>
                  <th className="text-right px-4 py-3 font-bold">Angsuran</th>
                  <th className="text-right px-4 py-3 font-bold">Bunga</th>
                  <th className="text-right px-4 py-3 font-bold">Pokok</th>
                  <th className="text-right px-4 py-3 font-bold">Sisa Pinjaman</th>
                </tr>
              </thead>
              <tbody>
                {visibleAmort.map((row) => (
                  <tr key={row.bulan} className="border-b border-[var(--color-divider)] hover:bg-[var(--color-surface-soft)] transition-colors">
                    <td className="px-4 py-3 font-display text-[var(--color-text-muted)]">{row.bulan}</td>
                    <td className="px-4 py-3 text-right font-mono-stat text-[var(--color-text-primary)] font-semibold">{formatRupiah(row.angsuran)}</td>
                    <td className="px-4 py-3 text-right font-mono-stat text-[var(--color-text-muted)]">{formatRupiah(row.bunga)}</td>
                    <td className="px-4 py-3 text-right font-mono-stat text-[var(--color-text-muted)]">{formatRupiah(row.pokok)}</td>
                    <td className="px-4 py-3 text-right font-mono-stat text-[var(--color-text-secondary)]">{formatRupiah(row.sisa)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {tenor > 12 && (
            <p className="text-xs text-[var(--color-text-muted)] mt-4 font-display">* Hanya menampilkan 12 dari {tenor} bulan.</p>
          )}
        </div>
      )}
    </div>
  );
}
