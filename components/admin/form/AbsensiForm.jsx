"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import clsx from "clsx";
import {
  FiArrowLeft,
  FiCheck,
  FiCheckCircle,
  FiMessageSquare,
  FiRotateCcw,
  FiSave,
  FiSearch,
  FiAlertCircle,
} from "react-icons/fi";
import { hitungPersentase } from "@/lib/utils/absensi";
import { simpanBatchAbsensi } from "@/lib/actions/absensi";

const STATUS_OPTIONS = [
  {
    value: "HADIR",
    short: "H",
    label: "Hadir",
    activeClass:
      "bg-[var(--admin-pengurus-people)] text-[#fffdf7] border-[var(--admin-pengurus-people)]",
    idleClass:
      "bg-[var(--admin-pengurus-paper)] text-[var(--color-muted)] border-[var(--color-surface)] hover:bg-[var(--admin-pengurus-people-soft)] hover:text-[var(--admin-pengurus-people)]",
  },
  {
    value: "IZIN",
    short: "I",
    label: "Izin",
    activeClass:
      "bg-[var(--admin-pengurus-divisions)] text-[#fffdf7] border-[var(--admin-pengurus-divisions)]",
    idleClass:
      "bg-[var(--admin-pengurus-paper)] text-[var(--color-muted)] border-[var(--color-surface)] hover:bg-[var(--admin-pengurus-divisions-soft)] hover:text-[var(--admin-pengurus-divisions)]",
  },
  {
    value: "SAKIT",
    short: "S",
    label: "Sakit",
    activeClass:
      "bg-[var(--brand-blue-mid)] text-[#fffdf7] border-[var(--brand-blue-mid)]",
    idleClass:
      "bg-[var(--admin-pengurus-paper)] text-[var(--color-muted)] border-[var(--color-surface)] hover:bg-[var(--brand-blue-soft)] hover:text-[var(--brand-blue-mid)]",
  },
  {
    value: "ALPA",
    short: "A",
    label: "Alpa",
    activeClass:
      "bg-[var(--admin-pengurus-periods)] text-[#fffdf7] border-[var(--admin-pengurus-periods)]",
    idleClass:
      "bg-[var(--admin-pengurus-paper)] text-[var(--color-muted)] border-[var(--color-surface)] hover:bg-[var(--admin-pengurus-periods-soft)] hover:text-[var(--admin-pengurus-periods)]",
  },
];

function formatTanggalWIB(isoString) {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(isoString));
}

export default function AbsensiForm({ sesi, initialRows }) {
  const [rows, setRows] = useState(initialRows);
  const [search, setSearch] = useState("");
  const [openNoteIds, setOpenNoteIds] = useState(() =>
    new Set(initialRows.filter((r) => r.keterangan.trim() !== "").map((r) => r.anggotaId))
  );
  const [isDirty, setIsDirty] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isPending, startTransition] = useTransition();

  const router = useRouter();

  const updateStatus = (anggotaId, status) => {
    setRows((prev) =>
      prev.map((row) => (row.anggotaId === anggotaId ? { ...row, status } : row))
    );
    setIsDirty(true);
    setFeedback(null);
  };

  const updateKeterangan = (anggotaId, keterangan) => {
    setRows((prev) =>
      prev.map((row) => (row.anggotaId === anggotaId ? { ...row, keterangan } : row))
    );
    setIsDirty(true);
    setFeedback(null);
  };

  const toggleNote = (anggotaId) => {
    setOpenNoteIds((prev) => {
      const next = new Set(prev);
      if (next.has(anggotaId)) next.delete(anggotaId);
      else next.add(anggotaId);
      return next;
    });
  };

  const setAllStatus = (status) => {
    setRows((prev) => prev.map((row) => ({ ...row, status })));
    setIsDirty(true);
    setFeedback(null);
  };

  const handleSave = () => {
    setFeedback(null);
    startTransition(async () => {
      try {
        await simpanBatchAbsensi(
          sesi.id,
          rows.map((r) => ({
            anggotaId: r.anggotaId,
            status: r.status,
            keterangan: r.keterangan,
          }))
        );
        setIsDirty(false);
        setFeedback({ type: "success", text: "Absensi berhasil disimpan." });
        router.push("/dashboard/absensi");
      } catch (err) {
        setFeedback({
          type: "error",
          text: err?.message || "Gagal menyimpan absensi. Coba lagi.",
        });
      }
    });
    
  };

  const rekap = rows.reduce(
    (acc, r) => {
      if (r.status === "HADIR") acc.hadir += 1;
      else if (r.status === "IZIN") acc.izin += 1;
      else if (r.status === "SAKIT") acc.sakit += 1;
      else acc.alpa += 1;
      return acc;
    },
    { hadir: 0, izin: 0, sakit: 0, alpa: 0 }
  );

  const persentaseLive = hitungPersentase(rekap);

  const filteredRows = rows.filter((r) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      r.nama.toLowerCase().includes(q) ||
      r.divisiLabel.toLowerCase().includes(q) ||
      r.jabatanLabel.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-5xl space-y-5 pb-28">
      {/* Header Sesi */}
      <div className="space-y-3">
        <Link
          href="/dashboard/absensi"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-muted)] transition hover:text-[var(--brand-blue-deep)]"
        >
          <FiArrowLeft className="h-4 w-4" />
          Kembali ke Overview Absensi
        </Link>

        <div className="rounded-2xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] p-5 shadow-xs">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span className="inline-block rounded-full bg-[var(--brand-blue-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--brand-blue-deep)]">
                {sesi.periodeNama}
              </span>
              <h1 className="mt-2 text-xl font-bold text-[var(--color-primary)] sm:text-2xl">
                {sesi.judul}
              </h1>
              <p className="mt-0.5 text-sm text-[var(--color-muted)]">
                {formatTanggalWIB(sesi.tanggal)}
              </p>
              {sesi.catatan && (
                <p className="mt-2 text-sm text-[var(--color-text)]">{sesi.catatan}</p>
              )}
            </div>

            <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-1">
              <span className="text-xs font-medium uppercase tracking-wide text-[var(--color-muted)]">
                Skor Kehadiran
              </span>
              <span className="text-3xl font-bold tabular-nums text-[var(--brand-blue-deep)]">
                {persentaseLive}%
              </span>
            </div>
          </div>

          {/* Ringkasan Hitungan */}
          <div className="mt-4 grid grid-cols-4 gap-2 border-t border-[var(--color-surface)] pt-4 text-center">
            <div className="rounded-xl bg-[var(--admin-pengurus-people-soft)] px-2 py-2">
              <div className="text-lg font-bold tabular-nums text-[var(--admin-pengurus-people)]">
                {rekap.hadir}
              </div>
              <div className="text-xs font-medium text-[var(--admin-pengurus-people)]/80">
                Hadir
              </div>
            </div>
            <div className="rounded-xl bg-[var(--admin-pengurus-divisions-soft)] px-2 py-2">
              <div className="text-lg font-bold tabular-nums text-[var(--admin-pengurus-divisions)]">
                {rekap.izin}
              </div>
              <div className="text-xs font-medium text-[var(--admin-pengurus-divisions)]/80">
                Izin
              </div>
            </div>
            <div className="rounded-xl bg-[var(--brand-blue-soft)] px-2 py-2">
              <div className="text-lg font-bold tabular-nums text-[var(--brand-blue-mid)]">
                {rekap.sakit}
              </div>
              <div className="text-xs font-medium text-[var(--brand-blue-mid)]/80">
                Sakit
              </div>
            </div>
            <div className="rounded-xl bg-[var(--admin-pengurus-periods-soft)] px-2 py-2">
              <div className="text-lg font-bold tabular-nums text-[var(--admin-pengurus-periods)]">
                {rekap.alpa}
              </div>
              <div className="text-xs font-medium text-[var(--admin-pengurus-periods)]/80">
                Alpa
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar Cari & Aksi Massal */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, divisi, jabatan..."
            className="w-full rounded-xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] py-2 pl-9 pr-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:border-[var(--brand-blue-mid)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAllStatus("HADIR")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--admin-pengurus-people)]/25 bg-[var(--admin-pengurus-people-soft)] px-3 py-2 text-xs font-semibold text-[var(--admin-pengurus-people)] transition hover:opacity-90"
          >
            <FiCheck className="h-3.5 w-3.5" />
            Tandai Semua Hadir
          </button>
          <button
            type="button"
            onClick={() => setAllStatus("ALPA")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] px-3 py-2 text-xs font-semibold text-[var(--color-muted)] transition hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
          >
            <FiRotateCcw className="h-3.5 w-3.5" />
            Reset Alpa
          </button>
        </div>
      </div>

      {/* Daftar Anggota */}
      <div className="overflow-hidden rounded-2xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] divide-y divide-[var(--color-surface)]">
        {filteredRows.length === 0 ? (
          <div className="p-8 text-center text-sm text-[var(--color-muted)]">
            Tidak ada anggota yang cocok dengan pencarian.
          </div>
        ) : (
          filteredRows.map((row) => {
            const nomorAsli = rows.findIndex((r) => r.anggotaId === row.anggotaId) + 1;
            const noteOpen = openNoteIds.has(row.anggotaId);

            return (
              <div key={row.anggotaId} className="p-3.5 sm:px-5 sm:py-3.5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-0.5 w-6 shrink-0 text-right text-xs font-medium tabular-nums text-[var(--color-muted)]">
                      {nomorAsli}.
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[var(--color-primary)]">
                        {row.nama}
                      </p>
                      <p className="truncate text-xs text-[var(--color-muted)]">
                        {[row.divisiLabel, row.jabatanLabel].filter(Boolean).join(" • ")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-1.5 pl-9 sm:pl-0">
                    {STATUS_OPTIONS.map((opt) => {
                      const active = row.status === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => updateStatus(row.anggotaId, opt.value)}
                          title={opt.label}
                          className={clsx(
                            "rounded-lg border px-3 py-1.5 text-xs font-semibold transition sm:min-w-16",
                            active ? opt.activeClass : opt.idleClass
                          )}
                        >
                          <span className="sm:hidden">{opt.short}</span>
                          <span className="hidden sm:inline">{opt.label}</span>
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => toggleNote(row.anggotaId)}
                      title="Tambah / ubah keterangan"
                      className={clsx(
                        "ml-1 rounded-lg border p-2 transition",
                        row.keterangan.trim() !== ""
                          ? "border-[var(--color-accent)] bg-[var(--admin-pengurus-divisions-soft)] text-[var(--admin-pengurus-divisions)]"
                          : "border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
                      )}
                    >
                      <FiMessageSquare className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {noteOpen && (
                  <div className="mt-2.5 pl-9">
                    <input
                      type="text"
                      value={row.keterangan}
                      onChange={(e) => updateKeterangan(row.anggotaId, e.target.value)}
                      placeholder="Keterangan singkat (misal: izin kuliah, sakit demam)..."
                      className="w-full rounded-lg border border-[var(--color-surface)] bg-[var(--color-background)] px-3 py-1.5 text-xs text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:border-[var(--brand-blue-mid)] focus:bg-[var(--admin-pengurus-paper)] focus:outline-none"
                    />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Sticky Save Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <div className="min-w-0 text-xs sm:text-sm">
            {feedback ? (
              <span
                className={clsx(
                  "inline-flex items-center gap-1.5 font-medium",
                  feedback.type === "success"
                    ? "text-[var(--admin-pengurus-people)]"
                    : "text-[var(--admin-pengurus-periods)]"
                )}
              >
                {feedback.type === "success" ? (
                  <FiCheckCircle className="h-4 w-4 shrink-0" />
                ) : (
                  <FiAlertCircle className="h-4 w-4 shrink-0" />
                )}
                {feedback.text}
              </span>
            ) : isDirty ? (
              <span className="font-medium text-[var(--admin-pengurus-divisions)]">
                Ada perubahan belum disimpan • {rows.length} anggota
              </span>
            ) : (
              <span className="text-[var(--color-muted)]">
                {rows.length} anggota • Skor {persentaseLive}%
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={isPending || !isDirty}
            className={clsx(
              "inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition",
              isPending || !isDirty
                ? "cursor-not-allowed bg-[var(--color-surface)] text-[var(--color-muted)]"
                : "bg-[var(--brand-blue-deep)] text-[#fffdf7] hover:bg-[var(--brand-blue)]"
            )}
          >
            <FiSave className="h-4 w-4" />
            {isPending ? "Menyimpan..." : "Simpan Absensi"}
          </button>
        </div>
      </div>
    </div>
  );
}