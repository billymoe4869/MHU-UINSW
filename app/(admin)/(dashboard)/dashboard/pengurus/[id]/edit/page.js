import { notFound } from "next/navigation";
import PengurusForm from "@/components/admin/form/PengurusForm";
import {
  getAllDivisi,
  getAllPeriode,
  getPengurusById,
  getActivePeriode,
} from "@/lib/service/pengurus";

export default async function EditPengurus({ params, searchParams }) {
  const [{ id }, { periode: requestedPeriodId }] = await Promise.all([
    params,
    searchParams,
  ]);
  const [pengurus, divisions, periods, activePeriod] = await Promise.all([
    getPengurusById(id),
    getAllDivisi(),
    getAllPeriode(),
    getActivePeriode(),
  ]);

  if (!pengurus) notFound();

  const defaultPeriodId =
    pengurus.penugasan.find(
      (assignment) => assignment.periodeId === requestedPeriodId,
    )?.periodeId ||
    pengurus.penugasan.find((assignment) => assignment.periode?.isActive)
      ?.periodeId ||
    activePeriod?.id ||
    pengurus.penugasan[0]?.periodeId ||
    "";
  const selectedAssignment = pengurus.penugasan.find(
    (assignment) => assignment.periodeId === defaultPeriodId,
  );
  const formPengurus = selectedAssignment
    ? {
        ...pengurus,
        nama: selectedAssignment.nama,
        jabatan: selectedAssignment.jabatan,
        divisi:
          selectedAssignment.divisiPeriode?.nama ||
          selectedAssignment.divisiNama ||
          selectedAssignment.divisi?.nama ||
          "",
        fotoUrl: selectedAssignment.fotoUrl || pengurus.fotoUrl,
        tingkat: selectedAssignment.tingkat,
        urutan: selectedAssignment.urutan,
        deskripsi: selectedAssignment.deskripsi,
      }
    : pengurus;

  return (
    <PengurusForm
      pengurus={formPengurus}
      divisions={divisions}
      periods={periods}
      defaultPeriodId={defaultPeriodId}
    />
  );
}
