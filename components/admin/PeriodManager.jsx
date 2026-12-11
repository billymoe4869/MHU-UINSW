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

function dateInputValue(date) {
  return new Date(date).toISOString().slice(0, 10);
}

function formatPeriodDate(date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

function PeriodCard({ period }) {
  const canDelete = period._count?.penugasan === 0;

  return (
    <article className="space-y-4 rounded-xl border border-[var(--admin-pengurus-periods-soft)] border-l-4 border-l-[var(--admin-pengurus-periods)] bg-[var(--admin-pengurus-paper)] p-4 sm:p-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-950">
            {period.nama}
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {formatPeriodDate(period.mulaiPada)} —{" "}
            {formatPeriodDate(period.selesaiPada)}
          </p>
        </div>
        {period.isActive ? (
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
        <div className={adminFieldGroupClassName}>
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
            htmlFor={`periode-urutan-${period.id}`}
            className={adminLabelClassName}
          >
            Urutan arsip
          </label>
          <input
            id={`periode-urutan-${period.id}`}
            name="urutan"
            type="number"
            min="0"
            step="1"
            required
            defaultValue={period.urutan}
            className={adminInputClassName}
          />
        </div>
        <div className={adminFieldGroupClassName}>
          <label
            htmlFor={`periode-mulai-${period.id}`}
            className={adminLabelClassName}
          >
            Tanggal mulai
          </label>
          <input
            id={`periode-mulai-${period.id}`}
            name="mulaiPada"
            type="date"
            required
            defaultValue={dateInputValue(period.mulaiPada)}
            className={adminInputClassName}
          />
        </div>
        <div className={adminFieldGroupClassName}>
          <label
            htmlFor={`periode-selesai-${period.id}`}
            className={adminLabelClassName}
          >
            Tanggal selesai
          </label>
          <input
            id={`periode-selesai-${period.id}`}
            name="selesaiPada"
            type="date"
            required
            defaultValue={dateInputValue(period.selesaiPada)}
            className={adminInputClassName}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
          <p className="text-sm text-slate-600">
            {period._count?.penugasan || 0} anggota ·{" "}
            {period._count?.periodeDivisi || 0} data divisi per periode
          </p>
          <div className="flex items-center gap-2">
            <SubmitButton label="Simpan perubahan" />
            {canDelete ? (
              <DeleteButton
                onDelete={() => deletePeriodeAction(period.id)}
                title={`Hapus periode ${period.nama}`}
                message={`Periode ini belum memiliki penugasan anggota. Periode dan ${period._count?.periodeDivisi || 0} snapshot divisi beserta thumbnail-nya akan dihapus.`}
                label={`Hapus periode ${period.nama}`}
              />
            ) : (
              <span
                title="Kosongkan data anggota dan divisi periode ini sebelum menghapus."
                className="px-2 text-xs text-slate-500"
              >
                Hapus anggota periode terlebih dahulu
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
            <PeriodCard key={period.id} period={period} />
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
            Isi masa jabatan. Setelah dibuat, Anda bisa memilihnya saat
            menambahkan anggota.
          </p>
        </header>
        <form
          action={createPeriodeAction}
          className="grid gap-4 rounded-xl border border-amber-200 bg-[var(--admin-pengurus-paper)] p-4 md:grid-cols-2"
        >
          <div className={adminFieldGroupClassName}>
            <label htmlFor="nama-periode" className={adminLabelClassName}>
              Nama periode
            </label>
            <input
              id="nama-periode"
              name="nama"
              required
              maxLength={120}
              placeholder="Contoh: 2025—2027"
              className={adminInputClassName}
            />
          </div>
          <div className={adminFieldGroupClassName}>
            <label htmlFor="urutan-periode" className={adminLabelClassName}>
              Urutan arsip
            </label>
            <input
              id="urutan-periode"
              name="urutan"
              type="number"
              min="0"
              step="1"
              required
              defaultValue={periods.length}
              className={adminInputClassName}
            />
          </div>
          <div className={adminFieldGroupClassName}>
            <label htmlFor="mulai-periode" className={adminLabelClassName}>
              Tanggal mulai
            </label>
            <input
              id="mulai-periode"
              name="mulaiPada"
              type="date"
              required
              className={adminInputClassName}
            />
          </div>
          <div className={adminFieldGroupClassName}>
            <label htmlFor="selesai-periode" className={adminLabelClassName}>
              Tanggal selesai
            </label>
            <input
              id="selesai-periode"
              name="selesaiPada"
              type="date"
              required
              className={adminInputClassName}
            />
          </div>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input type="checkbox" name="isActive" />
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
