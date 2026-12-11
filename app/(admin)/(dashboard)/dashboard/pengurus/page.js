import Link from "next/link";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import PengurusSectionNav from "@/components/admin/PengurusSectionNav";
import {
  getActivePeriode,
  getAllDivisi,
  getAllPeriode,
  getPengurusByPeriode,
} from "@/lib/service/pengurus";

const cards = [
  {
    href: "/dashboard/pengurus/anggota",
    number: "01",
    title: "Data anggota",
    description: "Lihat daftar pengurus per periode, tambah anggota, edit, atau hapus penugasan.",
    action: "Buka daftar anggota",
    tone: "people",
  },
  {
    href: "/dashboard/pengurus/divisi",
    number: "02",
    title: "Master dan foto divisi",
    description: "Atur nama divisi serta thumbnail dan keterangan khusus setiap periode.",
    action: "Kelola divisi",
    tone: "divisions",
  },
  {
    href: "/dashboard/pengurus/periode",
    number: "03",
    title: "Periode jabatan",
    description: "Buat periode, perbarui tanggal, lihat arsip, dan tentukan periode aktif.",
    action: "Kelola periode",
    tone: "periods",
  },
];

const cardToneClasses = {
  people: {
    border: "border-[var(--admin-pengurus-people-soft)]",
    label: "text-[var(--admin-pengurus-people)]",
    action:
      "border-[var(--admin-pengurus-people)] text-[var(--admin-pengurus-people)] hover:bg-[var(--admin-pengurus-people-soft)]",
  },
  divisions: {
    border: "border-[var(--admin-pengurus-divisions-soft)]",
    label: "text-[var(--admin-pengurus-divisions)]",
    action:
      "border-[var(--admin-pengurus-divisions)] text-[var(--admin-pengurus-divisions)] hover:bg-[var(--admin-pengurus-divisions-soft)]",
  },
  periods: {
    border: "border-[var(--admin-pengurus-periods-soft)]",
    label: "text-[var(--admin-pengurus-periods)]",
    action:
      "border-[var(--admin-pengurus-periods)] text-[var(--admin-pengurus-periods)] hover:bg-[var(--admin-pengurus-periods-soft)]",
  },
};

export default async function PengurusDashboardPage() {
  const [periods, activePeriod, divisions] = await Promise.all([
    getAllPeriode(),
    getActivePeriode(),
    getAllDivisi(),
  ]);
  const activeAssignments = activePeriod
    ? await getPengurusByPeriode(activePeriod.id)
    : [];

  return (
    <section className="pengurus-admin space-y-6 rounded-3xl bg-[var(--admin-pengurus-canvas)] p-4 sm:p-6">
      <AdminPageHeader
        eyebrow="Pengelolaan organisasi"
        title="Kepengurusan"
        description="Pilih bagian yang ingin dikelola. Perubahan data anggota selalu terikat pada periode yang dipilih."
      />
      <PengurusSectionNav active="Ringkasan" />

      <section
        aria-label="Ringkasan periode aktif"
        className="grid gap-4 sm:grid-cols-3"
      >
        <article className="rounded-2xl border border-[var(--admin-pengurus-people-soft)] border-l-4 border-l-[var(--admin-pengurus-people)] bg-[var(--admin-pengurus-people-soft)] p-5">
          <p className="text-sm font-medium text-slate-600">Periode aktif</p>
          <p className="mt-2 text-xl font-bold text-slate-950">
            {activePeriod?.nama || "Belum ditentukan"}
          </p>
        </article>
        <article className="rounded-2xl border border-[var(--admin-pengurus-divisions-soft)] border-l-4 border-l-[var(--admin-pengurus-divisions)] bg-[var(--admin-pengurus-divisions-soft)] p-5">
          <p className="text-sm font-medium text-slate-600">
            Anggota periode aktif
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-950">
            {activeAssignments.length}
          </p>
        </article>
        <article className="rounded-2xl border border-[var(--admin-pengurus-periods-soft)] border-l-4 border-l-[var(--admin-pengurus-periods)] bg-[var(--admin-pengurus-periods-soft)] p-5">
          <p className="text-sm font-medium text-slate-600">
            Periode arsip
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-950">
            {periods.length}
          </p>
        </article>
      </section>

      {!activePeriod && (
        <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          Belum ada periode aktif. Buat periode terlebih dahulu, lalu tandai
          sebagai aktif sebelum menambahkan susunan pengurus.
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        {cards.map((card) => {
          const tone = cardToneClasses[card.tone];
          return (
            <article
              key={card.href}
              className={`flex min-h-64 flex-col rounded-2xl border ${tone.border} bg-[var(--admin-pengurus-paper)] p-5 shadow-sm transition-shadow hover:shadow-md`}
            >
              <p
                className={`text-xs font-bold tracking-widest ${tone.label}`}
              >
                {card.number}
              </p>
              <h2 className="mt-3 text-xl font-bold text-slate-950">
                {card.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                {card.description}
              </p>
              <Link
                href={card.href}
                className={`mt-5 inline-flex min-h-11 items-center justify-center rounded-lg border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 ${tone.action}`}
              >
                {card.action}
              </Link>
            </article>
          );
        })}
      </div>

      <p className="text-sm text-slate-600">
        {divisions.length} master divisi tersedia.
      </p>
    </section>
  );
}
