import AdminDataTable from "@/components/admin/AdminDataTable";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminStatusBadge from "@/components/admin/AdminStatusBadge";
import DeleteEventBtn from "@/components/admin/button/DeleteEventBtrn";
import { getAllEventAdmin } from "@/lib/service/event";
import Link from "next/link";
import { MdEdit } from "react-icons/md";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
});

const columns = [
  { key: "number", label: "No", className: "w-16", mobileHidden: true },
  { key: "title", label: "Kegiatan" },
  { key: "date", label: "Tanggal", className: "w-44" },
  { key: "status", label: "Status", className: "w-32" },
  { key: "actions", label: "Aksi", className: "w-32 text-right" },
];

export default async function DaftarKegiatan() {
  const kegiatan = await getAllEventAdmin();
  const rows = kegiatan.map((item, index) => ({
    id: item.id,
    cells: {
      number: index + 1,
      title: (
        <span className="block max-w-xl break-words font-medium text-slate-900">
          {item.title}
        </span>
      ),
      date: dateFormatter.format(item.eventDate),
      status: <AdminStatusBadge status={item.status} />,
      actions: (
        <div className="flex items-center gap-1">
          <Link
            href={`/dashboard/kegiatan/${item.id}/edit`}
            aria-label={`Edit kegiatan: ${item.title}`}
            title="Edit kegiatan"
            className="flex size-11 items-center justify-center rounded-lg text-blue-800 transition-colors duration-200 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
          >
            <MdEdit className="size-5" aria-hidden="true" />
          </Link>
          <DeleteEventBtn
            id={item.id}
            label={`Hapus kegiatan: ${item.title}`}
          />
        </div>
      ),
    },
  }));

  return (
    <section className="space-y-6">
      <AdminPageHeader
        eyebrow="Konten website"
        title="Kegiatan"
        description={`Atur jadwal dan publikasi kegiatan. ${kegiatan.length} kegiatan tersimpan.`}
        actionHref="/dashboard/kegiatan/tambah"
        actionLabel="Tambah kegiatan"
      />
      <AdminDataTable
        caption="Daftar kegiatan"
        columns={columns}
        rows={rows}
        emptyTitle="Belum ada kegiatan"
        emptyDescription="Tambahkan kegiatan agar jadwal dan informasinya dapat dikelola di sini."
      />
    </section>
  );
}
