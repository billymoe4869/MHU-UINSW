import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DeleteAnggotaButton from "@/components/admin/button/DeleteAnggotaButton";
import PengurusSectionNav from "@/components/admin/PengurusSectionNav";
import { getAnggotaById } from "@/lib/service/pengurus";

export default async function AnggotaDetailPage({ params }) {
  const { id } = await params;
  const anggota = await getAnggotaById(id);
  if (!anggota) notFound();

  return (
    <section className="pengurus-admin space-y-6 rounded-3xl bg-[var(--admin-pengurus-canvas)] p-4 sm:p-6">
      <AdminPageHeader
        eyebrow="Buku induk anggota"
        title={anggota.nama}
        description="Biodata master dan seluruh riwayat penempatan lintas periode."
        actionHref="/dashboard/pengurus/anggota"
        actionLabel="Kembali ke anggota"
      />
      <PengurusSectionNav active="Master Anggota" />

      <section className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-[12rem_minmax(0,1fr)]">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-sky-50 md:max-w-48">
          {anggota.fotoUrl ? (
            <Image
              src={anggota.fotoUrl}
              alt={`Foto ${anggota.nama}`}
              fill
              unoptimized
              sizes="192px"
              className="object-cover object-top"
            />
          ) : (
            <span className="grid size-full place-items-center text-4xl font-bold text-sky-900">
              {anggota.nama
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => Array.from(part)[0] || "")
                .join("")
                .toLocaleUpperCase("id-ID")}
            </span>
          )}
        </div>
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-blue-800">
                Biodata anggota
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-950">
                {anggota.nama}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/dashboard/pengurus/anggota/${anggota.id}/edit`}
                className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Edit biodata
              </Link>
              <DeleteAnggotaButton anggota={anggota} />
            </div>
          </div>
          {anggota.deskripsi ? (
            <p className="mt-4 whitespace-pre-line text-sm leading-6 text-slate-700">
              {anggota.deskripsi}
            </p>
          ) : (
            <p className="mt-4 text-sm text-slate-500">
              Belum ada biodata tambahan.
            </p>
          )}
          <p className="mt-auto pt-6 text-sm text-slate-600">
            {anggota.kepengurusan.length} riwayat penempatan
          </p>
        </div>
      </section>

      <section
        aria-labelledby="anggota-riwayat-title"
        className="space-y-4 rounded-2xl border border-[var(--admin-pengurus-people-soft)] bg-[var(--admin-pengurus-people-soft)] p-5"
      >
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-blue-800">
              Perjalanan kepengurusan
            </p>
            <h2
              id="anggota-riwayat-title"
              className="mt-1 text-xl font-semibold text-slate-950"
            >
              Riwayat jabatan dan divisi
            </h2>
          </div>
          <Link
            href={`/dashboard/pengurus/tambah?anggota=${anggota.id}`}
            className="inline-flex min-h-11 items-center rounded-lg border border-blue-800 px-4 py-2 text-sm font-semibold text-blue-800 transition hover:bg-blue-50"
          >
            Buat penempatan
          </Link>
        </header>

        {anggota.kepengurusan.length > 0 ? (
          <ol className="space-y-3">
            {anggota.kepengurusan.map((appointment) => (
              <li
                key={appointment.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
              >
                <div>
                  <p className="font-semibold text-slate-950">
                    {appointment.jabatan}
                    <span className="font-normal text-slate-600">
                      {" "}
                      · {appointment.divisi?.nama || "Pengurus inti / BPH"}
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {appointment.periode.nama} · urutan {appointment.urutan}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {appointment.periode.isAktif && (
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                      Aktif
                    </span>
                  )}
                  <Link
                    href={`/dashboard/pengurus/${appointment.id}/edit?periode=${appointment.periodeId}`}
                    className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-blue-800 hover:bg-blue-50"
                  >
                    Edit penempatan
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-600">
            Anggota ini belum memiliki penempatan jabatan.
          </p>
        )}
      </section>
    </section>
  );
}
