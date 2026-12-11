import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DivisionManager from "@/components/admin/DivisionManager";
import PengurusSectionNav from "@/components/admin/PengurusSectionNav";
import {
  getActivePeriode,
  getAllDivisi,
  getAllPeriode,
  getDivisiPeriode,
} from "@/lib/service/pengurus";

export default async function DivisiPage({ searchParams }) {
  const { periode: requestedPeriodId } = await searchParams;
  const [divisions, periods, activePeriod] = await Promise.all([
    getAllDivisi(),
    getAllPeriode(),
    getActivePeriode(),
  ]);
  const selectedPeriod =
    periods.find((period) => period.id === requestedPeriodId) ||
    activePeriod ||
    periods[0] ||
    null;
  const periodDivisions = selectedPeriod
    ? await getDivisiPeriode(selectedPeriod.id)
    : [];

  return (
    <section className="pengurus-admin space-y-6 rounded-3xl bg-[var(--admin-pengurus-canvas)] p-4 sm:p-6">
      <AdminPageHeader
        eyebrow="Pengelolaan organisasi"
        title="Divisi"
        description="Kelola nama master divisi, lalu atur thumbnail dan keterangan secara terpisah untuk setiap periode."
        actionHref="/dashboard/pengurus/anggota"
        actionLabel="Lihat anggota"
      />
      <PengurusSectionNav active="Divisi" />
      <DivisionManager
        divisions={divisions}
        periods={periods}
        period={selectedPeriod}
        periodDivisions={periodDivisions}
      />
    </section>
  );
}
