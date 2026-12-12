import { notFound } from "next/navigation";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DivisionDetailManager from "@/components/admin/DivisionDetailManager";
import PengurusSectionNav from "@/components/admin/PengurusSectionNav";
import { getDivisiById } from "@/lib/service/pengurus";

export default async function DivisiDetailPage({ params }) {
  const { id } = await params;
  const division = await getDivisiById(id);
  if (!division) notFound();

  return (
    <section className="pengurus-admin space-y-6 rounded-3xl bg-[var(--admin-pengurus-canvas)] p-4 sm:p-6">
      <AdminPageHeader
        eyebrow="Master divisi"
        title={division.nama}
        description="Perbarui nama, urutan, deskripsi, dan foto master divisi yang digunakan di seluruh periode."
        actionHref="/dashboard/pengurus/divisi"
        actionLabel="Kembali ke divisi"
      />
      <PengurusSectionNav active="Master Divisi" />
      <DivisionDetailManager division={division} />
    </section>
  );
}
