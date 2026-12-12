"use client";

import {
  createPeriodeAction,
  deletePeriodeAction,
  setActivePeriodeAction,
  updatePeriodeAction,
} from "@/lib/actions/pengurus";
import DeleteButton from "@/components/admin/button/DeleteButton";
import SubmitButton from "@/components/admin/SubmitButton";
import {
  adminFieldGroupClassName,
  adminInputClassName,
  adminLabelClassName,
} from "@/components/admin/form/AdminFormShell";

function PeriodCard({ period, hasOtherPeriods }) {
  const canDelete = !period.isAktif || !hasOtherPeriods;

  return (
    <article className="space-y-4 rounded-2xl border border-[var(--admin-pengurus-periods-soft)] border-l-4 border-l-[var(--admin-pengurus-periods)] bg-[var(--admin-pengurus-paper)] p-4 sm:p-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-950">
            {period.nama}
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {period.tahunMulai}–{period.tahunSelesai} ·{" "}
            {period._count.kepengurusan} penempatan
          </p>
        </div>
        {period.isAktif ? (
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            Periode aktif
          </span>
        ) : (
          <form action={() => setActivePeriodeAction(period.id)}>
            <button
              type="submit"
              className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Jadikan aktif
            </button>
          </form>
        )}
      </header>

      <form
        action={updatePeriodeAction}
        className="grid gap-4 border-t border-[var(--admin-pengurus-periods-soft)] pt-4 sm:grid-cols-2"
      >
        <input type="hidden" name="id" value={period.id} />
        <div className={`${adminFieldGroupClassName} sm:col-span-2`}>
          <label
            htmlFor={`periode-nama-${period.id}`}
            className={adminLabelClassName}
          >
            Nama periode
          </label>
          <input
            id={`periode-nama-${period.id}`}
            name="nama"
            required
            maxLength={120}
            defaultValue={period.nama}
            className={adminInputClassName}
          />
        </div>
        <div className={adminFieldGroupClassName}>
          <label
            htmlFor={`periode-tahun-mulai-${period.id}`}
            className={adminLabelClassName}
          >
            Tahun mulai
          </label>
          <input
            id={`periode-tahun-mulai-${period.id}`}
            name="tahunMulai"
            type="number"
            min="1900"
            max="2200"
            step="1"
            required
            defaultValue={period.tahunMulai}
            className={adminInputClassName}
          />
        </div>
        <div className={adminFieldGroupClassName}>
          <label
            htmlFor={`periode-tahun-selesai-${period.id}`}
            className={adminLabelClassName}
          >
            Tahun selesai
          </label>
          <input
            id={`periode-tahun-selesai-${period.id}`}
            name="tahunSelesai"
            type="number"
            min="1900"
            max="2200"
            step="1"
            required
            defaultValue={period.tahunSelesai}
            className={adminInputClassName}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
          <p className="text-sm text-slate-600">
            Data penempatan mengikuti periode ini. Menghapus periode menghapus
            penempatannya, bukan data master anggota atau divisi.
          </p>
          <div className="flex items-center gap-2">
            <SubmitButton label="Simpan periode" />
            {canDelete ? (
              <DeleteButton
                onDelete={() => deletePeriodeAction(period.id)}
                title={`Hapus periode ${period.nama}`}
                message={`Periode ini memiliki ${period._count.kepengurusan} penempatan. Penempatan pada periode ini akan dihapus; data master anggota dan divisi tetap disimpan.`}
                label={`Hapus periode ${period.nama}`}
              />
            ) : (
              <span className="max-w-48 text-xs text-slate-500">
                Jadikan periode lain aktif sebelum menghapus.
              </span>
            )}
          </div>
        </div>
      </form>
    </article>
  );
}

export default function PeriodManager({ periods }) {
  return (
    <section className="space-y-5">
      {periods.length > 0 ? (
        <div className="space-y-4">
          {periods.map((period) => (
            <PeriodCard
              key={period.id}
              period={period}
              hasOtherPeriods={periods.length > 1}
            />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-slate-600">
          Belum ada periode kepengurusan. Buat periode pertama di bawah ini.
        </p>
      )}

      <section
        aria-labelledby="create-period-title"
        className="space-y-4 rounded-2xl border border-[var(--admin-pengurus-divisions-soft)] bg-[var(--admin-pengurus-divisions-soft)] p-4 sm:p-6"
      >
        <header>
          <p className="text-sm font-semibold text-blue-800">Langkah awal</p>
          <h2
            id="create-period-title"
            className="mt-1 text-xl font-semibold text-slate-950"
          >
            Buat periode baru
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Periode baru dimulai tanpa penempatan. Tambahkan susunan melalui
            menu Struktur.
          </p>
        </header>
        <form
          action={createPeriodeAction}
          className="grid gap-4 rounded-xl border border-amber-200 bg-[var(--admin-pengurus-paper)] p-4 md:grid-cols-2"
        >
          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <label htmlFor="nama-periode" className={adminLabelClassName}>
              Nama periode
            </label>
            <input
              id="nama-periode"
              name="nama"
              required
              maxLength={120}
              placeholder="Contoh: 2025/2026"
              className={adminInputClassName}
            />
          </div>
          <div className={adminFieldGroupClassName}>
            <label htmlFor="tahun-mulai-periode" className={adminLabelClassName}>
              Tahun mulai
            </label>
            <input
              id="tahun-mulai-periode"
              name="tahunMulai"
              type="number"
              min="1900"
              max="2200"
              step="1"
              required
              className={adminInputClassName}
            />
          </div>
          <div className={adminFieldGroupClassName}>
            <label
              htmlFor="tahun-selesai-periode"
              className={adminLabelClassName}
            >
              Tahun selesai
            </label>
            <input
              id="tahun-selesai-periode"
              name="tahunSelesai"
              type="number"
              min="1900"
              max="2200"
              step="1"
              required
              className={adminInputClassName}
            />
          </div>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input type="checkbox" name="isAktif" />
            Jadikan periode aktif
          </label>
          <div className="flex items-end justify-end">
            <SubmitButton label="Buat periode" />
          </div>
        </form>
      </section>
    </section>
  );
}
