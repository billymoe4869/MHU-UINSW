import { notFound } from "next/navigation";
import AnggotaForm from "@/components/admin/form/AnggotaForm";
import { getAnggotaById } from "@/lib/service/pengurus";

export default async function EditAnggotaPage({ params }) {
  const { id } = await params;
  const anggota = await getAnggotaById(id);
  if (!anggota) notFound();

  return (
    <AnggotaForm
      anggota={anggota}
      returnHref={`/dashboard/pengurus/anggota/${anggota.id}`}
    />
  );
}
