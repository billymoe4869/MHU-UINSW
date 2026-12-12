import AdminPageHeader from "@/components/admin/AdminPageHeader";
import ManagementStructure from "@/components/admin/ManagementStructure";
import PlacementDialog from "@/components/admin/PlacementDialog";
import PengurusSectionNav from "@/components/admin/PengurusSectionNav";
import {
  getActivePeriode,
  getAllAnggota,
  getAllDivisi,
  getAllPeriode,
  getKepengurusanByPeriode,
} from "@/lib/service/pengurus";

export default async function PengurusDashboardPage({ searchParams }) {
  const [
    { periode: requestedPeriodId },
    periods,
    activePeriod,
    divisions,
    members,
  ] =
    await Promise.all([
      searchParams,
      getAllPeriode(),
      getActivePeriode(),
      getAllDivisi(),
      getAllAnggota(),
    ]);
  const period =
    periods.find((item) => item.id === requestedPeriodId) || activePeriod;
  const appointments = period
    ? await getKepengurusanByPeriode(period.id)
    : [];
  const coreCount = appointments.filter(
    (appointment) => appointment.divisiId === null,
  ).length;

  return (
    <section className="pengurus-admin space-y-6 rounded-3xl bg-[var(--admin-pengurus-canvas)] p-4 sm:p-6">
      <AdminPageHeader
        eyebrow="Pengelolaan organisasi"
        title="Struktur kepengurusan"
        description="Setiap jabatan terikat pada satu periode, sementara profil anggota dapat digunakan kembali lintas periode."
        actionHref={
          period
            ? `/dashboard/pengurus/tambah?periode=${period.id}`
            : "/dashboard/pengurus/periode"
        }
        actionLabel={period ? "Tambah penempatan" : "Buat periode"}
      />
      <PengurusSectionNav active="Struktur" />
      {period && (
        <div className="flex justify-end">
          <PlacementDialog
            members={members}
            divisions={divisions}
            periods={periods}
            periodId={period.id}
          />
        </div>
      )}

      <section
        aria-label="Filter struktur berdasarkan periode"
        className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-end sm:justify-between"
      >
        <form
          action="/dashboard/pengurus"
          method="get"
          className="flex w-full flex-col gap-2 sm:max-w-sm"
        >
          <label
            htmlFor="management-period"
            className="text-sm font-semibold text-slate-800"
          >
            Tampilkan periode
          </label>
          <div className="flex gap-2">
            <select
              id="management-period"
              name="periode"
              defaultValue={period?.id || ""}
              className="min-h-11 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-100"
            >
              {periods.length === 0 && (
                <option value="">Belum ada periode</option>
              )}
              {periods.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.nama}
                  {item.isAktif ? " — Aktif" : ""}
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={periods.length === 0}
              className="min-h-11 rounded-lg border border-blue-800 px-4 text-sm font-semibold text-blue-800 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Tampilkan
            </button>
          </div>
        </form>
        <p className="text-sm text-slate-600">
          {period ? (
            <>
              {period.isAktif ? (
                <span className="mr-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                  Periode aktif
                </span>
              ) : (
                <span className="mr-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  Arsip
                </span>
              )}
              {appointments.length} penempatan · {coreCount} pengurus inti
            </>
          ) : (
            "Belum ada periode"
          )}
        </p>
      </section>

      <ManagementStructure
        period={period}
        divisions={divisions}
        appointments={appointments}
      />
    </section>
  );
}
