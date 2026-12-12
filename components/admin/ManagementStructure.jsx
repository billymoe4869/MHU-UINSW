import Image from "next/image";
import Link from "next/link";
import DeleteKepengurusanButton from "@/components/admin/button/DeleteKepengurusanButton";

function AppointmentCard({ appointment, periodId }) {
  const member = appointment.anggota;
  const initials = member.nama
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0] || "")
    .join("")
    .toLocaleUpperCase("id-ID");

  return (
    <article className="flex min-w-0 items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
      <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-sky-100">
        {member.fotoUrl ? (
          <Image
            src={member.fotoUrl}
            alt=""
            fill
            unoptimized
            sizes="64px"
            className="object-cover object-top"
          />
        ) : (
          <span className="grid size-full place-items-center font-bold text-sky-900">
            {initials}
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-slate-950">{member.nama}</p>
        <p className="mt-1 truncate text-sm text-slate-600">
          {appointment.jabatan} · Urutan {appointment.urutan}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <Link
          href={`/dashboard/pengurus/${appointment.id}/edit?periode=${periodId}`}
          aria-label={`Edit penempatan ${member.nama} sebagai ${appointment.jabatan}`}
          title="Edit penempatan"
          className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-blue-800 transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
        >
          Edit
        </Link>
        <DeleteKepengurusanButton appointment={appointment} />
      </div>
    </article>
  );
}

export default function ManagementStructure({
  period,
  divisions,
  appointments,
}) {
  const coreAppointments = appointments.filter(
    (appointment) => appointment.divisiId === null,
  );
  const assignedDivisions = divisions
    .map((division) => ({
      ...division,
      appointments: appointments.filter(
        (appointment) => appointment.divisiId === division.id,
      ),
    }))
    .filter((division) => division.appointments.length > 0);

  if (!period) {
    return (
      <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm leading-6 text-slate-600">
        Buat periode terlebih dahulu, lalu tandai satu periode sebagai aktif
        untuk mulai menyusun kepengurusan.
      </p>
    );
  }

  if (appointments.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm leading-6 text-slate-600">
        Belum ada penempatan pada periode {period.nama}. Tambahkan anggota dari
        master atau buat profil baru.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {coreAppointments.length > 0 && (
        <section
          aria-labelledby="core-appointments-title"
          className="space-y-4 rounded-2xl border border-[var(--admin-pengurus-people-soft)] bg-[var(--admin-pengurus-people-soft)] p-5"
        >
          <header>
            <p className="text-sm font-semibold text-blue-800">
              Tanpa divisi
            </p>
            <h2
              id="core-appointments-title"
              className="mt-1 text-xl font-bold text-slate-950"
            >
              Pengurus inti / BPH
            </h2>
          </header>
          <div className="grid gap-3 lg:grid-cols-2">
            {coreAppointments.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                periodId={period.id}
              />
            ))}
          </div>
        </section>
      )}

      {assignedDivisions.map((division) => (
        <section
          key={division.id}
          aria-labelledby={`division-${division.id}`}
          className="space-y-4 rounded-2xl border border-[var(--admin-pengurus-divisions-soft)] bg-[var(--admin-pengurus-paper)] p-5"
        >
          <header className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-[var(--admin-pengurus-divisions)]">
                Divisi · Urutan {division.urutan}
              </p>
              <h2
                id={`division-${division.id}`}
                className="mt-1 text-xl font-bold text-slate-950"
              >
                {division.nama}
              </h2>
            </div>
            <span className="text-sm text-slate-600">
              {division.appointments.length} penempatan
            </span>
          </header>
          <div className="grid gap-3 lg:grid-cols-2">
            {division.appointments.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                periodId={period.id}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
