import AdminFormShell from "@/components/admin/form/AdminFormShell";
import PlacementForm from "@/components/admin/form/PlacementForm";
import {
  getActivePeriode,
  getAllAnggota,
  getAllDivisi,
  getAllPeriode,
} from "@/lib/service/pengurus";

export default async function TambahPenempatanPage({ searchParams }) {
  const [{ periode: requestedPeriodId, anggota: requestedAnggotaId }, periods, activePeriod, members, divisions] =
    await Promise.all([
      searchParams,
      getAllPeriode(),
      getActivePeriode(),
      getAllAnggota(),
      getAllDivisi(),
    ]);
  const periodId =
    periods.find((period) => period.id === requestedPeriodId)?.id ||
    activePeriod?.id ||
    "";
  const initialAnggotaId = members.some(
    (member) => member.id === requestedAnggotaId,
  )
    ? requestedAnggotaId
    : "";

  return (
    <AdminFormShell
      eyebrow="Struktur kepengurusan"
      title="Buat penempatan"
      description="Tautkan anggota master ke jabatan dalam satu periode. Profil orang tetap sama saat periode berganti."
      backHref="/dashboard/pengurus"
      backLabel="Kembali ke struktur"
    >
      {periods.length > 0 ? (
        <PlacementForm
          members={members}
          divisions={divisions}
          periods={periods}
          periodId={periodId}
          initialAnggotaId={initialAnggotaId}
        />
      ) : (
        <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          Buat periode terlebih dahulu sebelum menambahkan penempatan.
        </p>
      )}
    </AdminFormShell>
  );
}
