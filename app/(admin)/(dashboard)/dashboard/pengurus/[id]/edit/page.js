import { notFound } from "next/navigation";
import AdminFormShell from "@/components/admin/form/AdminFormShell";
import PlacementForm from "@/components/admin/form/PlacementForm";
import {
  getAllAnggota,
  getAllDivisi,
  getAllPeriode,
  getKepengurusanById,
} from "@/lib/service/pengurus";

export default async function EditPenempatanPage({ params }) {
  const { id } = await params;
  const [appointment, members, divisions, periods] = await Promise.all([
    getKepengurusanById(id),
    getAllAnggota(),
    getAllDivisi(),
    getAllPeriode(),
  ]);
  if (!appointment) notFound();

  return (
    <AdminFormShell
      eyebrow={`Periode ${appointment.periode.nama}`}
      title={`Edit penempatan ${appointment.jabatan}`}
      description="Perubahan berlaku hanya untuk penempatan pada periode ini. Profil master anggota tetap terpisah."
      backHref={`/dashboard/pengurus?periode=${appointment.periodeId}`}
      backLabel="Kembali ke struktur periode"
    >
      <PlacementForm
        members={members}
        divisions={divisions}
        periods={periods}
        periodId={appointment.periodeId}
        appointment={appointment}
      />
    </AdminFormShell>
  );
}
