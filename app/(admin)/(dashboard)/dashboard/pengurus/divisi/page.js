import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DivisionManager from "@/components/admin/DivisionManager";
import PengurusSectionNav from "@/components/admin/PengurusSectionNav";
import { getAllDivisi } from "@/lib/service/pengurus";

export default async function DivisiPage() {
  const divisions = await getAllDivisi();

  return (
    <section className="pengurus-admin space-y-6 rounded-3xl bg-[var(--admin-pengurus-canvas)] p-4 sm:p-6">
      <AdminPageHeader
        eyebrow="Pengelolaan organisasi"
        title="Master divisi"
        description="Buat daftar induk divisi yang dapat dipakai di berbagai periode, lalu atur urutan, informasi, dan foto."
        actionHref="/dashboard/pengurus/anggota"
        actionLabel="Lihat anggota"
      />
      <PengurusSectionNav active="Master Divisi" />
      <DivisionManager divisions={divisions} />
    </section>
  );
}
