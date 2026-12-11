import Image from "next/image";
import Link from "next/link";
import {
  getActivePeriode,
  getPublicPengurusByPeriod,
} from "@/lib/service/pengurus";

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0] || "")
    .join("")
    .toLocaleUpperCase("id-ID");
}

export default async function PengurusHero() {
  const period = await getActivePeriode();
  const assignments = period
    ? await getPublicPengurusByPeriod(period.id)
    : [];
  const selected = assignments.slice(0, 4).map((assignment) => ({
    id: assignment.id,
    nama: assignment.nama || assignment.pengurus.nama,
    jabatan: assignment.jabatan,
    fotoUrl: assignment.fotoUrl || assignment.pengurus.fotoUrl,
  }));

  return (
    <section className="home-management" aria-labelledby="home-management-title">
      <div className="home-section-heading">
        <div>
          <p className="home-section__eyebrow">Organisasi mahasiswa</p>
          <h2 id="home-management-title" className="home-section__title">
            Pengurus HMPS MHU
          </h2>
        </div>
        <Link
          href="/kepengurusan"
          className="home-section__link"
        >
          Lihat struktur kepengurusan
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      {selected.length > 0 ? (
        <div className="home-management__grid">
          {selected.map((person) => (
            <Link
              key={person.id}
              href="/kepengurusan"
              className="home-management-card group"
            >
              <div className="home-management-card__photo">
                {person.fotoUrl ? (
                  <Image
                    src={person.fotoUrl}
                    alt={`Foto ${person.nama}`}
                    fill
                    sizes="(max-width: 640px) 42vw, 160px"
                    className="object-cover object-top"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="home-management-card__placeholder"
                  >
                    {initials(person.nama)}
                  </span>
                )}
              </div>
              <h3 className="home-card-title line-clamp-2">{person.nama}</h3>
              <p className="home-card-meta line-clamp-2">{person.jabatan}</p>
            </Link>
          ))}
        </div>
      ) : (
        <p className="home-empty-state">
          Data kepengurusan belum tersedia.
        </p>
      )}
    </section>
  );
}
