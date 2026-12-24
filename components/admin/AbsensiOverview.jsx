"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  MdAdd,
  MdClose,
  MdDeleteOutline,
  MdEditNote,
  MdEventNote,
  MdGroups,
  MdPercent,
  MdSearch,
  MdTrendingUp,
} from "react-icons/md";
import { createSesiAbsensi, deleteSesiAbsensi } from "@/lib/actions/absensi";
import ConfirmModal from "./ConfirmModal";

function formatTanggalPendek(isoString) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date(isoString));
}

function formatTanggalLengkap(isoString) {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(isoString));
}

function getTodayDateInput() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
  }).format(new Date()); // Format YYYY-MM-DD
}

function getBadgePersentase(nilai) {
  if (nilai >= 80) {
    return "bg-[var(--admin-pengurus-people-soft)] text-[var(--admin-pengurus-people)]";
  }
  if (nilai >= 60) {
    return "bg-[var(--admin-pengurus-divisions-soft)] text-[var(--admin-pengurus-divisions)]";
  }
  return "bg-[var(--admin-pengurus-periods-soft)] text-[var(--admin-pengurus-periods)]";
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] p-3 shadow-sm">
      <p className="text-xs font-semibold text-[var(--color-primary)]">{item.judul}</p>
      <p className="text-[11px] text-[var(--color-muted)]">{item.tanggalLengkap}</p>
      <p className="mt-1.5 text-sm font-bold text-[var(--brand-blue-deep)]">
        {item.persentase}%
      </p>
      <p className="mt-0.5 text-[11px] text-[var(--color-muted)]">
        H:{item.rekap.hadir} • I:{item.rekap.izin} • S:{item.rekap.sakit} • A:{item.rekap.alpa}
      </p>
    </div>
  );
}

export default function AbsensiOverview({
  periodeNama,
  totalSesi,
  rataRataPeriode,
  sesiList,
  anggotaRekap,
}) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [judul, setJudul] = useState("");
  const [tanggal, setTanggal] = useState(getTodayDateInput);
  const [catatan, setCatatan] = useState("");
  const [formError, setFormError] = useState("");
  const [searchAnggota, setSearchAnggota] = useState("");
  const [sortBy, setSortBy] = useState("urutan"); // "urutan" | "tertinggi" | "terendah"
  const [isPending, startTransition] = useTransition();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [isDeleting, startDeleteTransition] = useTransition();

  const chartData = sesiList.map((s) => ({
    ...s,
    label: formatTanggalPendek(s.tanggal),
    tanggalLengkap: formatTanggalLengkap(s.tanggal),
  }));

  const sesiTerbaru = [...sesiList].reverse();
  const lastSesi = sesiTerbaru[0] ?? null;

  const filteredAnggota = anggotaRekap
    .filter((a) => {
      const q = searchAnggota.trim().toLowerCase();
      if (!q) return true;
      return (
        a.nama.toLowerCase().includes(q) ||
        a.divisiList.join(" ").toLowerCase().includes(q) ||
        a.jabatanList.join(" ").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === "tertinggi") return b.persentase - a.persentase;
      if (sortBy === "terendah") return a.persentase - b.persentase;
      return 0;
    });

  const handleCreate = (e) => {
    e.preventDefault();
    setFormError("");

    startTransition(async () => {
      try {
        const created = await createSesiAbsensi({ judul, tanggal, catatan });
        setModalOpen(false);
        setJudul("");
        setCatatan("");
        // Langsung arahkan ke halaman pengisian absen sesi yang baru dibuat
        router.push(`/dashboard/absensi/${created.id}`);
      } catch (err) {
        setFormError(err?.message || "Gagal membuat sesi rapat.");
      }
    });
  };

  const handleCloseDelete = () => {
  if (isDeleting) return;
  setDeleteTarget(null);
  setDeleteError("");
};

const handleConfirmDelete = () => {
  if (!deleteTarget) return;
  setDeleteError("");

  startDeleteTransition(async () => {
    try {
      await deleteSesiAbsensi(deleteTarget.id);
      setDeleteTarget(null);
      router.refresh();
    } catch (err) {
      setDeleteError(err?.message || "Gagal menghapus sesi rapat. Coba lagi.");
    }
  });
};

  return (
    <>
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-block rounded-full bg-[var(--brand-blue-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--brand-blue-deep)]">
            {periodeNama}
          </span>
          <h1 className="mt-1.5 text-2xl font-bold text-[var(--color-primary)]">
            Absensi Rapat
          </h1>
          <p className="text-sm text-[var(--color-muted)]">
            Pantau tren kehadiran dari rapat ke rapat dan kelola daftar hadir pengurus.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--brand-blue-deep)] px-4 py-2.5 text-sm font-semibold text-[#fffdf7] transition hover:bg-[var(--brand-blue)]"
        >
          <MdAdd className="h-5 w-5" />
          Buat Sesi Rapat
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] p-4">
          <div className="flex items-center justify-between text-[var(--color-muted)]">
            <span className="text-xs font-medium">Total Rapat</span>
            <MdEventNote className="h-4 w-4 text-[var(--brand-blue-mid)]" />
          </div>
          <p className="mt-2 text-2xl font-bold tabular-nums text-[var(--color-primary)]">
            {totalSesi}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] p-4">
          <div className="flex items-center justify-between text-[var(--color-muted)]">
            <span className="text-xs font-medium">Rata-rata Kehadiran</span>
            <MdPercent className="h-4 w-4 text-[var(--admin-pengurus-people)]" />
          </div>
          <p className="mt-2 text-2xl font-bold tabular-nums text-[var(--admin-pengurus-people)]">
            {rataRataPeriode}%
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] p-4">
          <div className="flex items-center justify-between text-[var(--color-muted)]">
            <span className="text-xs font-medium">Rapat Terakhir</span>
            <MdTrendingUp className="h-4 w-4 text-[var(--color-accent)]" />
          </div>
          <p className="mt-2 text-2xl font-bold tabular-nums text-[var(--brand-blue-deep)]">
            {lastSesi ? `${lastSesi.persentase}%` : "-"}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] p-4">
          <div className="flex items-center justify-between text-[var(--color-muted)]">
            <span className="text-xs font-medium">Pengurus Aktif</span>
            <MdGroups className="h-4 w-4 text-[var(--admin-pengurus-divisions)]" />
          </div>
          <p className="mt-2 text-2xl font-bold tabular-nums text-[var(--color-primary)]">
            {anggotaRekap.length}
          </p>
        </div>
      </div>

      {/* Grafik Tren Rapat ke Rapat */}
      <div className="rounded-2xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[var(--color-primary)]">
              Tren Kehadiran Rapat ke Rapat
            </h2>
            <p className="text-xs text-[var(--color-muted)]">
              Persentase berbobot (Hadir 1, Izin/Sakit 0.5, Alpa 0)
            </p>
          </div>
        </div>

        {chartData.length === 0 ? (
          <div className="flex h-52 items-center justify-center rounded-xl border border-dashed border-[var(--color-surface)] text-sm text-[var(--color-muted)]">
            Belum ada sesi rapat. Klik &ldquo;Buat Sesi Rapat&rdquo; untuk memulai.
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="absensiFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#087ab5" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#087ab5" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0ede8" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "#7a7068", fontSize: 12 }}
                  axisLine={{ stroke: "#f0ede8" }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fill: "#7a7068", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="persentase"
                  stroke="#07395f"
                  strokeWidth={2.5}
                  fill="url(#absensiFill)"
                  dot={{ r: 4, fill: "#c8922b", stroke: "#fffdf7", strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: "#087ab5", stroke: "#fffdf7", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Daftar Riwayat Sesi Rapat */}
      <div className="overflow-hidden rounded-2xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)]">
        <div className="border-b border-[var(--color-surface)] px-5 py-4">
          <h2 className="text-base font-bold text-[var(--color-primary)]">
            Riwayat Sesi Rapat
          </h2>
          <p className="text-xs text-[var(--color-muted)]">
            Klik &ldquo;Isi / Edit&rdquo; pada rapat mana saja untuk membuka lembar absen.
          </p>
        </div>

        {sesiTerbaru.length === 0 ? (
          <div className="p-8 text-center text-sm text-[var(--color-muted)]">
            Belum ada riwayat rapat pada periode ini.
          </div>
        ) : (
          <div className="divide-y divide-[var(--color-surface)]">
            {sesiTerbaru.map((sesi) => (
              <div
                key={sesi.id}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <Link
                    href={`/dashboard/absensi/${sesi.id}`}
                    className="block truncate text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--brand-blue)]"
                  >
                    {sesi.judul}
                  </Link>
                  <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                    {formatTanggalLengkap(sesi.tanggal)} • H:{sesi.rekap.hadir} I:{sesi.rekap.izin} S:{sesi.rekap.sakit} A:{sesi.rekap.alpa}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={clsx(
                      "rounded-full px-2.5 py-1 text-xs font-bold tabular-nums",
                      getBadgePersentase(sesi.persentase)
                    )}
                  >
                    {sesi.persentase}%
                  </span>

                  <Link
                    href={`/dashboard/absensi/${sesi.id}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-[var(--brand-blue-line)] bg-[var(--brand-blue-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--brand-blue-deep)] transition hover:bg-[var(--brand-blue-pale)]"
                  >
                    <MdEditNote className="h-4 w-4" />
                    Isi / Edit
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                        setDeleteError("");
                        setDeleteTarget(sesi);
                    }}
                    disabled={isDeleting}
                    title="Hapus sesi rapat"
                    className="rounded-xl border border-[var(--color-surface)] p-1.5 text-[var(--color-muted)] transition hover:border-[var(--admin-pengurus-periods)]/30 hover:bg-[var(--admin-pengurus-periods-soft)] hover:text-[var(--admin-pengurus-periods)]"
                  >
                    <MdDeleteOutline className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tabel Rekap Persentase per Anggota */}
      <div className="overflow-hidden rounded-2xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)]">
        <div className="flex flex-col gap-3 border-b border-[var(--color-surface)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-[var(--color-primary)]">
              Rekap Persentase per Anggota
            </h2>
            <p className="text-xs text-[var(--color-muted)]">
              Menampilkan {filteredAnggota.length} dari {anggotaRekap.length} pengurus aktif
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <MdSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
              <input
                type="text"
                value={searchAnggota}
                onChange={(e) => setSearchAnggota(e.target.value)}
                placeholder="Cari anggota..."
                className="w-full rounded-xl border border-[var(--color-surface)] bg-[var(--color-background)] py-1.5 pl-9 pr-3 text-xs text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:border-[var(--brand-blue-mid)] focus:outline-none sm:w-48"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-[var(--color-surface)] bg-[var(--color-background)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] focus:border-[var(--brand-blue-mid)] focus:outline-none"
            >
              <option value="urutan">Urutan Pengurus</option>
              <option value="tertinggi">Skor Tertinggi</option>
              <option value="terendah">Skor Terendah</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-surface)] bg-[var(--color-background)] text-xs font-semibold text-[var(--color-muted)]">
                <th className="px-5 py-3">Anggota</th>
                <th className="px-3 py-3 text-center">H</th>
                <th className="px-3 py-3 text-center">I</th>
                <th className="px-3 py-3 text-center">S</th>
                <th className="px-3 py-3 text-center">A</th>
                <th className="px-5 py-3 text-right">Persentase</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-surface)]">
              {filteredAnggota.map((anggota) => (
                <tr key={anggota.id} className="hover:bg-[var(--color-background)]/60">
                  <td className="px-5 py-3">
                    <p className="font-semibold text-[var(--color-primary)]">{anggota.nama}</p>
                    <p className="text-xs text-[var(--color-muted)]">
                      {anggota.divisiList.join(", ")} • {anggota.jabatanList.join(" / ")}
                    </p>
                  </td>
                  <td className="px-3 py-3 text-center font-medium tabular-nums text-[var(--admin-pengurus-people)]">
                    {anggota.rekap.hadir}
                  </td>
                  <td className="px-3 py-3 text-center font-medium tabular-nums text-[var(--admin-pengurus-divisions)]">
                    {anggota.rekap.izin}
                  </td>
                  <td className="px-3 py-3 text-center font-medium tabular-nums text-[var(--brand-blue-mid)]">
                    {anggota.rekap.sakit}
                  </td>
                  <td className="px-3 py-3 text-center font-medium tabular-nums text-[var(--admin-pengurus-periods)]">
                    {anggota.rekap.alpa}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <span
                      className={clsx(
                        "inline-block rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums",
                        getBadgePersentase(anggota.persentase)
                      )}
                    >
                      {anggota.persentase}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Buat Sesi Rapat Baru */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[1px]">
          <div className="w-full max-w-md rounded-2xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[var(--color-primary)]">
                Buat Sesi Rapat Baru
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
              >
                <MdClose className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--color-text)]">
                  Judul Rapat
                </label>
                <input
                  type="text"
                  required
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  placeholder="Contoh: Rapat Pleno Bulanan #3"
                  className="w-full rounded-xl border border-[var(--color-surface)] bg-[var(--color-background)] px-3 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:border-[var(--brand-blue-mid)] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--color-text)]">
                  Tanggal Rapat
                </label>
                <input
                  type="date"
                  required
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  className="w-full rounded-xl border border-[var(--color-surface)] bg-[var(--color-background)] px-3 py-2 text-sm text-[var(--color-text)] focus:border-[var(--brand-blue-mid)] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--color-text)]">
                  Catatan (Opsional)
                </label>
                <textarea
                  rows={2}
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  placeholder="Lokasi atau agenda singkat..."
                  className="w-full rounded-xl border border-[var(--color-surface)] bg-[var(--color-background)] px-3 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:border-[var(--brand-blue-mid)] focus:outline-none"
                />
              </div>

              {formError && (
                <p className="rounded-lg bg-[var(--admin-pengurus-periods-soft)] px-3 py-2 text-xs font-medium text-[var(--admin-pengurus-periods)]">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-xl bg-[var(--brand-blue-deep)] px-4 py-2 text-sm font-semibold text-[#fffdf7] transition hover:bg-[var(--brand-blue)] disabled:opacity-60"
                >
                  {isPending ? "Membuat..." : "Buat & Mulai Absen"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>

    <ConfirmModal
  isOpen={Boolean(deleteTarget)}
  title="Hapus sesi rapat?"
  message={
    deleteTarget
      ? `Sesi "${deleteTarget.judul}" beserta seluruh log absensinya akan dihapus permanen.`
      : ""
  }
  onClose={handleCloseDelete}
  onConfirm={handleConfirmDelete}
  pending={isDeleting}
  error={deleteError}
/>
</>
  );
}