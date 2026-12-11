import ManagementArchive from "@/components/public/ManagementArchive";
import {
  getActivePeriode,
  getPublicPeriodeList,
  getPublicPengurusByPeriod,
} from "@/lib/service/pengurus";

export async function generateMetadata() {
  return {
    title: "Kepengurusan | HMPS MHU UINSW",
    description: "Struktur pengurus aktif dan arsip kepengurusan HMPS Manajemen Haji dan Umrah.",
  };
}

export default async function KepengurusanPage() {
  const [periods, period] = await Promise.all([
    getPublicPeriodeList(),
    getActivePeriode(),
  ]);
  const selectedPeriod = period || periods[0];
  if (!selectedPeriod) {
    return (
      <ManagementArchive periods={[]} period={null} assignments={[]} />
    );
  }

  const assignments = await getPublicPengurusByPeriod(selectedPeriod.id);

  return (
    <ManagementArchive
      periods={periods}
      period={selectedPeriod}
      assignments={assignments}
    />
  );
}
