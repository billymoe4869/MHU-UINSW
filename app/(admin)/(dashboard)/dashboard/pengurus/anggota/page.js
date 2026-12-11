import Image from "next/image";
import Link from "next/link";
import { MdEdit } from "react-icons/md";
import AdminDataTable from "@/components/admin/AdminDataTable";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DeleteAssignmentBtn from "@/components/admin/button/DeleteAssignmentBtn";
import PengurusSectionNav from "@/components/admin/PengurusSectionNav";
import {
  getActivePeriode,
  getAllPeriode,
  getPengurusByPeriode,
} from "@/lib/service/pengurus";

const tierLabels = {
  1: "Pimpinan utama",
  2: "Pengurus inti",
  3: "Divisi / anggota",
};

const columns = [
  { key: "number", label: "No", className: "w-16", mobileHidden: true },
  { key: "person", label: "Anggota" },
  { key: "tier", label: "Tingkat", className: "w-40" },
  { key: "division", label: "Divisi", className: "w-40" },
  { key: "order", label: "Urutan", className: "w-24" },
  { key: "actions", label: "Aksi", className: "w-32 text-right" },
];

export default async function AnggotaPage({ searchParams }) {
  const { periode: requestedPeriodId } = await searchParams;
  const [periods, activePeriod] = await Promise.all([
    getAllPeriode(),
    getActivePeriode(),
  ]);
  const selectedPeriod =
    periods.find((period) => period.id === requestedPeriodId) ||
    activePeriod ||
    periods[0] ||
    null;
  const assignments = selectedPeriod
    ? await getPengurusByPeriode(selectedPeriod.id)
    : [];
  const rows = assignments.map((assignment, index) => {
    const name = assignment.nama || assignment.pengurus.nama;
    const photo = assignment.fotoUrl || assignment.pengurus.fotoUrl;
    const division =
      assignment.divisiPeriode?.nama ||
      assignment.divisiNama ||
      assignment.divisi?.nama;

    return {
      id: assignment.id,
      cells: {
        number: index + 1,
        person: (
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-sky-100">
              {photo ? (
                <Image
                  src={photo}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover object-top"
                />
              ) : (
                <span className="grid size-full place-items-center text-sm font-bold text-sky-900">
                  {name
                    .trim()
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((part) => Array.from(part)[0] || "")
                    .join("")
                    .toLocaleUpperCase("id-ID")}
                </span>
              )}
            </div>
            <span className="min-w-0">
              <span className="block break-words font-medium text-slate-900">
                {name}
              </span>
              <span className="mt-1 block text-sm text-slate-600">
                {assignment.jabatan}
              </span>
            </span>
          </div>
        ),
        tier: tierLabels[assignment.tingkat] || "Divisi / anggota",
        division: division || "—",
        order: assignment.urutan,
        actions: selectedPeriod && (
          <div className="flex items-center gap-1">
            <Link
              href={`/dashboard/pengurus/${assignment.pengurusId}/edit?periode=${selectedPeriod.id}`}
              aria-label={`Edit data ${name} pada ${selectedPeriod.nama}`}
              title="Edit anggota"
              className="flex size-11 items-center justify-center rounded-lg text-blue-800 transition-colors duration-200 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
            >
              <MdEdit className="size-5" aria-hidden="true" />
            </Link>
            <DeleteAssignmentBtn
              id={assignment.id}
              name={name}
              periodName={selectedPeriod.nama}
            />
          </div>
        ),
      },
    };
  });

  return (
    <section className="pengurus-admin space-y-6 rounded-3xl bg-[var(--admin-pengurus-canvas)] p-4 sm:p-6">
      <AdminPageHeader
        eyebrow="Pengelolaan organisasi"
        title="Data anggota"
        description="Pantau dan kelola susunan anggota berdasarkan periode. Menghapus dari daftar hanya menghapus penugasan pada periode yang dipilih."
        actionHref={
          selectedPeriod
            ? `/dashboard/pengurus/tambah?periode=${selectedPeriod.id}`
            : "/dashboard/pengurus/periode"
        }
        actionLabel={selectedPeriod ? "Tambah anggota" : "Buat periode"}
      />
      <PengurusSectionNav active="Anggota" />

      <section
        aria-labelledby="select-period-title"
        className="space-y-3 rounded-xl border border-amber-200 border-t-4 border-t-[var(--cta-gold)] bg-[var(--admin-pengurus-paper)] p-4"
      >
        <div>
          <h2 id="select-period-title" className="font-semibold text-slate-900">
            Pilih periode
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Daftar anggota di bawah hanya menampilkan periode yang dipilih.
          </p>
        </div>
        {periods.length > 0 ? (
          <nav className="flex flex-wrap gap-2" aria-label="Daftar periode">
            {periods.map((period) => (
              <Link
                key={period.id}
                href={`/dashboard/pengurus/anggota?periode=${period.id}`}
                aria-current={period.id === selectedPeriod?.id ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold ${
                  period.id === selectedPeriod?.id
                    ? "border-[var(--cta-gold-active)] bg-[var(--cta-gold)] text-[var(--brand-blue-deep)]"
                    : "border-amber-200 bg-white text-slate-700 hover:border-amber-400 hover:bg-amber-50"
                }`}
              >
                {period.nama}
                {period.isActive ? " · Aktif" : ""}
              </Link>
            ))}
          </nav>
        ) : (
          <p className="text-sm text-slate-600">
            Belum ada periode.{" "}
            <Link
              href="/dashboard/pengurus/periode"
              className="font-semibold text-blue-800 underline"
            >
              Buat periode terlebih dahulu
            </Link>
            .
          </p>
        )}
      </section>

      {selectedPeriod && (
        <AdminDataTable
          caption={`Daftar anggota periode ${selectedPeriod.nama}`}
          columns={columns}
          rows={rows}
          emptyTitle="Belum ada anggota pada periode ini"
          emptyDescription="Gunakan tombol Tambah anggota untuk mulai mengisi susunan pengurus."
          tone="pengurus"
        />
      )}
    </section>
  );
}
