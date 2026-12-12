import AdminPageHeader from "@/components/admin/AdminPageHeader";
import PengurusSectionNav from "@/components/admin/PengurusSectionNav";
import PeriodManager from "@/components/admin/PeriodManager";
import { getAllPeriode } from "@/lib/service/pengurus";

export default async function PeriodePage() {
  const periods = await getAllPeriode();

  return (
    <section className="pengurus-admin space-y-6 rounded-3xl bg-[var(--admin-pengurus-canvas)] p-4 sm:p-6">
      <AdminPageHeader
        eyebrow="Pengelolaan organisasi"
        title="Periode kepengurusan"
        description="Buat dan perbarui masa jabatan, tandai periode yang sedang berjalan, dan pantau arsip."
      />
      <PengurusSectionNav active="Master Periode" />
      <PeriodManager periods={periods} />
    </section>
  );
}
