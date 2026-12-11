import PengurusForm from "@/components/admin/form/PengurusForm";
import { getAllDivisi, getAllPeriode, getActivePeriode } from "@/lib/service/pengurus";

export default async function TambahPengurus({ searchParams }) {
  const { periode: requestedPeriodId } = await searchParams;
  const [divisions, periods, activePeriod] = await Promise.all([
    getAllDivisi(),
    getAllPeriode(),
    getActivePeriode(),
  ]);
  const defaultPeriodId =
    periods.find((period) => period.id === requestedPeriodId)?.id ||
    activePeriod?.id ||
    "";
  return (
    <PengurusForm
      divisions={divisions}
      periods={periods}
      defaultPeriodId={defaultPeriodId}
    />
  );
}
