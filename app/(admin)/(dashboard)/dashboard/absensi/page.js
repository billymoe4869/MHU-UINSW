import { redirect } from "next/navigation";
import { auth } from "@/auth";
import {prisma} from "@/lib/prisma";
import { getAbsensiOverview, getRekapAnggota } from "@/lib/service/absensi";
import AbsensiOverview from "@/components/admin/AbsensiOverview";


export default async function AbsensiPage() {
  const session = await auth();
  const role = session?.user?.role;
  if (!session?.user?.id || (role !== "ADMIN" && role !== "SUPER_ADMIN")) {
    redirect("/login");
  }

  const periodeAktif = await prisma.periode.findFirst({
    where: { isAktif: true },
    select: { id: true, nama: true },
  });

  if (!periodeAktif) {
    return (
      <div className="mx-auto max-w-6xl rounded-2xl border border-[var(--color-surface)] bg-[var(--admin-pengurus-paper)] p-8 text-center">
        <h1 className="text-lg font-bold text-[var(--color-primary)]">
          Belum Ada Periode Aktif
        </h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Aktifkan satu periode kepengurusan terlebih dahulu sebelum membuat sesi absensi.
        </p>
      </div>
    );
  }

  const [overview, rekapData] = await Promise.all([
    getAbsensiOverview(periodeAktif.id),
    getRekapAnggota(periodeAktif.id),
  ]);

  // Serialisasi Date ke ISO string agar aman dikirim ke Client Component
  const serializedSesi = overview.sesiList.map((s) => ({
    ...s,
    tanggal: s.tanggal.toISOString(),
  }));

  return (
    <AbsensiOverview
      periodeNama={periodeAktif.nama}
      totalSesi={overview.totalSesi}
      rataRataPeriode={overview.rataRataPeriode}
      sesiList={serializedSesi}
      anggotaRekap={rekapData.anggotaRekap}
    />
  );
}