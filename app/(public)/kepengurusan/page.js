import ManagementArchive from "@/components/public/ManagementArchive";
import {
  getPublicActivePeriodeWithPengurus,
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
  const [periods, activePeriod] = await Promise.all([
    getPublicPeriodeList(),
    getPublicActivePeriodeWithPengurus(),
  ]);
  const selectedPeriod = activePeriod || periods[0];
  if (!selectedPeriod) {
    return (
      <ManagementArchive periods={[]} period={null} assignments={[]} />
    );
  }

  const assignments =
    activePeriod?.kepengurusan ||
    (await getPublicPengurusByPeriod(selectedPeriod.id));

  return (
    <ManagementArchive
      periods={periods}
      period={selectedPeriod}
      assignments={assignments}
    />
  );
}
