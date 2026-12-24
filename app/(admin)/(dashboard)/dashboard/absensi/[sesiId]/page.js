import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth"; 
import {prisma} from "@/lib/prisma"
import AbsensiForm from "@/components/admin/form/AbsensiForm";


export default async function IsiAbsensiPage({ params }) {
  const session = await auth();
  const role = session?.user?.role;
  if (!session?.user?.id || (role !== "ADMIN" && role !== "SUPER_ADMIN")) {
    redirect("/login");
  }

  const { sesiId } = await params;

  const sesi = await prisma.sesiAbsensi.findUnique({
    where: { id: sesiId },
    select: {
      id: true,
      judul: true,
      tanggal: true,
      catatan: true,
      periodeId: true,
      periode: { select: { nama: true } },
      logs: {
        select: {
          anggotaId: true,
          status: true,
          keterangan: true,
          anggota: { select: { id: true, nama: true, fotoUrl: true } },
        },
      },
    },
  });

  if (!sesi) notFound();

  // Ambil jabatan/divisi untuk konteks tampilan & urutan rapi
  const kepengurusanRows = await prisma.kepengurusan.findMany({
    where: { periodeId: sesi.periodeId },
    select: {
      anggotaId: true,
      jabatan: true,
      urutan: true,
      divisi: { select: { nama: true, urutan: true } },
    },
    orderBy: [{ divisi: { urutan: "asc" } }, { urutan: "asc" }],
  });

  const metaMap = new Map();
  for (const row of kepengurusanRows) {
    const namaDivisi = row.divisi?.nama ?? "BPH";
    if (!metaMap.has(row.anggotaId)) {
      metaMap.set(row.anggotaId, {
        jabatanList: [row.jabatan],
        divisiList: [namaDivisi],
        urutanDivisi: row.divisi?.urutan ?? -1,
        urutanAnggota: row.urutan,
      });
    } else {
      const m = metaMap.get(row.anggotaId);
      m.jabatanList.push(row.jabatan);
      if (!m.divisiList.includes(namaDivisi)) m.divisiList.push(namaDivisi);
    }
  }

  const initialRows = sesi.logs
    .map((log) => {
      const meta = metaMap.get(log.anggotaId) ?? {
        jabatanList: [],
        divisiList: [],
        urutanDivisi: 999,
        urutanAnggota: 999,
      };
      return {
        anggotaId: log.anggotaId,
        nama: log.anggota.nama,
        jabatanLabel: meta.jabatanList.join(" / "),
        divisiLabel: meta.divisiList.join(", "),
        urutanDivisi: meta.urutanDivisi,
        urutanAnggota: meta.urutanAnggota,
        status: log.status,
        keterangan: log.keterangan ?? "",
      };
    })
    .sort(
      (a, b) =>
        a.urutanDivisi - b.urutanDivisi ||
        a.urutanAnggota - b.urutanAnggota ||
        a.nama.localeCompare(b.nama, "id")
    );

  return (
    <AbsensiForm
      sesi={{
        id: sesi.id,
        judul: sesi.judul,
        tanggal: sesi.tanggal.toISOString(),
        catatan: sesi.catatan,
        periodeNama: sesi.periode.nama,
      }}
      initialRows={initialRows}
    />
  );
}