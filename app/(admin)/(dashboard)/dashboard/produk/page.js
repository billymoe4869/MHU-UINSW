import AdminDataTable from "@/components/admin/AdminDataTable";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdminStatusBadge from "@/components/admin/AdminStatusBadge";
import DeleteProductBtn from "@/components/admin/button/DeleteProductBtn";
import { getAllProductAdmin } from "@/lib/service/product";
import Link from "next/link";
import { MdEdit } from "react-icons/md";

const priceFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const columns = [
  { key: "number", label: "No", className: "w-16", mobileHidden: true },
  { key: "name", label: "Nama produk" },
  { key: "price", label: "Harga", className: "w-40" },
  { key: "status", label: "Status", className: "w-32" },
  { key: "actions", label: "Aksi", className: "w-32 text-right" },
];

export default async function DaftarProduk() {
  const produk = await getAllProductAdmin();
  const rows = produk.map((item, index) => ({
    id: item.id,
    cells: {
      number: index + 1,
      name: (
        <span className="block max-w-xl break-words font-medium text-slate-900">
          {item.name}
        </span>
      ),
      price: priceFormatter.format(item.price),
      status: <AdminStatusBadge status={item.status} />,
      actions: (
        <div className="flex items-center gap-1">
          <Link
            href={`/dashboard/produk/${item.id}/edit`}
            aria-label={`Edit produk: ${item.name}`}
            title="Edit produk"
            className="flex size-11 items-center justify-center rounded-lg text-blue-800 transition-colors duration-200 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
          >
            <MdEdit className="size-5" aria-hidden="true" />
          </Link>
          <DeleteProductBtn
            id={item.id}
            label={`Hapus produk: ${item.name}`}
          />
        </div>
      ),
    },
  }));

  return (
    <section className="space-y-6">
      <AdminPageHeader
        eyebrow="Konten website"
        title="Produk"
        description={`Kelola katalog produk dan status tampilannya. ${produk.length} produk tersimpan.`}
        actionHref="/dashboard/produk/tambah"
        actionLabel="Tambah produk"
      />
      <AdminDataTable
        caption="Daftar produk"
        columns={columns}
        rows={rows}
        emptyTitle="Belum ada produk"
        emptyDescription="Tambahkan produk untuk mulai membangun katalog."
      />
    </section>
  );
}
