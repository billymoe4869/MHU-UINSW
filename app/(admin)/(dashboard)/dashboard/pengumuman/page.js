import AdminDataTable from "@/components/admin/AdminDataTable";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminStatusBadge from "@/components/admin/AdminStatusBadge";
import DeleteAnnounBtn from "@/components/admin/button/DeleteAnnounBtn";
import { getAllAnnouncementAdmin } from "@/lib/service/announcement";
import Link from "next/link";
import { MdEdit } from "react-icons/md";

const columns = [
  { key: "number", label: "No", className: "w-16", mobileHidden: true },
  { key: "title", label: "Judul" },
  { key: "status", label: "Status", className: "w-32" },
  { key: "actions", label: "Aksi", className: "w-32 text-right" },
];

export default async function DaftarPengumuman() {
  const pengumuman = await getAllAnnouncementAdmin();
  const rows = pengumuman.map((item, index) => ({
    id: item.id,
    cells: {
      number: index + 1,
      title: (
        <span className="block max-w-2xl break-words font-medium text-slate-900">
          {item.title}
        </span>
      ),
      status: <AdminStatusBadge status={item.status} />,
      actions: (
        <div className="flex items-center gap-1">
          <Link
            href={`/dashboard/pengumuman/${item.id}/edit`}
            aria-label={`Edit pengumuman: ${item.title}`}
            title="Edit pengumuman"
            className="flex size-11 items-center justify-center rounded-lg text-blue-800 transition-colors duration-200 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
          >
            <MdEdit className="size-5" aria-hidden="true" />
          </Link>
          <DeleteAnnounBtn
            id={item.id}
            label={`Hapus pengumuman: ${item.title}`}
          />
        </div>
      ),
    },
  }));

  return (
    <section className="space-y-6">
      <AdminPageHeader
        eyebrow="Konten website"
        title="Pengumuman"
        description={`Kelola informasi dan pengumuman untuk pengunjung. ${pengumuman.length} pengumuman tersimpan.`}
        actionHref="/dashboard/pengumuman/tambah"
        actionLabel="Tambah pengumuman"
      />
      <AdminDataTable
        caption="Daftar pengumuman"
        columns={columns}
        rows={rows}
        emptyTitle="Belum ada pengumuman"
        emptyDescription="Tambahkan pengumuman pertama agar informasi penting mudah ditemukan."
      />
    </section>
  );
}
