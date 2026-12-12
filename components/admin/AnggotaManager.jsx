import Image from "next/image";
import Link from "next/link";

export default function AnggotaManager({ anggota }) {
  return (
    <section
      aria-labelledby="anggota-master-title"
      className="space-y-5 rounded-2xl border border-[var(--admin-pengurus-people-soft)] bg-[var(--admin-pengurus-people-soft)] p-4 sm:p-6"
    >
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-blue-800">
            Buku induk anggota
          </p>
          <h2
            id="anggota-master-title"
            className="mt-1 text-xl font-semibold tracking-tight text-slate-950"
          >
            Master anggota
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Satu profil per orang. Buka detail untuk melihat seluruh riwayat
            jabatan dan divisinya.
          </p>
        </div>
        <Link
          href="/dashboard/pengurus/anggota/tambah"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--cta-gold)] px-4 py-2 text-sm font-semibold text-[var(--brand-blue-deep)] transition hover:-translate-y-0.5 hover:bg-[var(--cta-gold-active)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
        >
          Tambah anggota
        </Link>
      </header>

      {anggota.length > 0 ? (
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {anggota.map((person) => (
            <li key={person.id}>
              <Link
                href={`/dashboard/pengurus/anggota/${person.id}`}
                className="group flex min-h-28 items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
              >
                <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-sky-100">
                  {person.fotoUrl ? (
                    <Image
                      src={person.fotoUrl}
                      alt=""
                      fill
                      unoptimized
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <span className="grid size-full place-items-center text-lg font-bold text-sky-900">
                      {person.nama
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
                  <span className="block truncate font-semibold text-slate-950 group-hover:text-blue-900">
                    {person.nama}
                  </span>
                  <span className="mt-1 block text-sm text-slate-600">
                    {person._count.kepengurusan} riwayat penugasan
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">
          Belum ada data master anggota. Tambahkan anggota untuk mulai membuat
          penempatan.
        </p>
      )}
    </section>
  );
}
