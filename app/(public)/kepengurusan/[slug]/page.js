import { notFound } from "next/navigation";
import ManagementArchive from "@/components/public/ManagementArchive";
import {
  getPublicPeriodeBySlug,
  getPublicPeriodeWithPengurusBySlug,
  getPublicPeriodeList,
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
    getPublicPeriodeWithPengurusBySlug(slug),
  ]);
  if (!period) notFound();

  return (
    <ManagementArchive
      periods={periods}
      period={period}
      assignments={period.kepengurusan}
    />
  );
}
