import { notFound } from "next/navigation";
import ManagementArchive from "@/components/public/ManagementArchive";
import {
  getPublicPeriodeBySlug,
  getPublicPeriodeList,
  getPublicPengurusByPeriod,
} from "@/lib/service/pengurus";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const period = await getPublicPeriodeBySlug(slug);
  if (!period) return { title: "Periode Tidak Ditemukan" };
  return {
    title: `Kepengurusan ${period.nama} | HMPS MHU UINSW`,
    description: `Struktur kepengurusan periode ${period.nama}.`,
  };
}

export default async function PeriodeKepengurusanPage({ params }) {
  const { slug } = await params;
  const [periods, period] = await Promise.all([
    getPublicPeriodeList(),
    getPublicPeriodeBySlug(slug),
  ]);
  if (!period) notFound();

  const assignments = await getPublicPengurusByPeriod(period.id);

  return (
    <ManagementArchive
      periods={periods}
      period={period}
      assignments={assignments}
    />
  );
}
