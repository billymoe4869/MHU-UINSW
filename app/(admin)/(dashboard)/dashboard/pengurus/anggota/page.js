import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AnggotaManager from "@/components/admin/AnggotaManager";
import PengurusSectionNav from "@/components/admin/PengurusSectionNav";
import { getAllAnggota } from "@/lib/service/pengurus";

export default async function AnggotaPage() {
  const anggota = await getAllAnggota();

  return (
    <section className="pengurus-admin space-y-6 rounded-3xl bg-[var(--admin-pengurus-canvas)] p-4 sm:p-6">
      <AdminPageHeader
        eyebrow="Pengelolaan organisasi"
        title="Master anggota"
        description="Kelola satu profil untuk setiap orang dan telusuri riwayat jabatannya di seluruh periode."
        actionHref="/dashboard/pengurus/tambah"
        actionLabel="Buat penempatan"
      />
      <PengurusSectionNav active="Master Anggota" />
      <AnggotaManager anggota={anggota} />
    </section>
  );
}
