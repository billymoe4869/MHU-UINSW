import Image from "next/image";
import Link from "next/link";

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0] || "")
    .join("")
    .toLocaleUpperCase("id-ID");
}

function PersonCard({ assignment, featured = false, compact = false }) {
  const name = assignment.anggota.nama;
  const photo = assignment.anggota.fotoUrl;
  const position = assignment.jabatan;

  return (
    <article
      className={[
        "management-person",
        featured && "management-person--featured",
        compact && "management-person--compact",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="management-person__photo">
        {photo ? (
          <Image
            src={photo}
            alt={`Foto ${name}`}
            fill={!compact}
            width={compact ? 144 : undefined}
            height={compact ? 144 : undefined}
            unoptimized
            sizes={
              compact
                ? "72px"
                : featured
                  ? "(max-width: 640px) 80vw, 320px"
                  : "(max-width: 640px) 50vw, 220px"
            }
            className="object-cover object-top"
          />
        ) : (
          <span className="management-person__initials" aria-hidden="true">
            {initials(name)}
          </span>
        )}
      </div>
      <div className="management-person__detail">
        <h3>{name}</h3>
        <p>{position}</p>
        {assignment.anggota.deskripsi && (
          <p className="management-person__description">
            {assignment.anggota.deskripsi}
          </p>
        )}
      </div>
    </article>
  );
}

export default function ManagementArchive({ periods, period, assignments }) {
  const coreAppointments = assignments.filter(
    (assignment) => assignment.divisiId === null,
  );
  const leaders = coreAppointments.filter((assignment) =>
    /^ketua(?: umum)?$/i.test(assignment.jabatan.trim()),
  );
  const core = coreAppointments.filter(
    (assignment) => !leaders.includes(assignment),
  );
  const divisionMembers = assignments.filter(
    (assignment) => assignment.divisiId !== null,
  );
  const divisionMap = new Map();

  for (const assignment of divisionMembers) {
    const divisionName = assignment.divisi?.nama || "Belum dikelompokkan";
    const key = assignment.divisiId || divisionName;
    if (!divisionMap.has(key)) {
      divisionMap.set(key, {
        id: key,
        name: divisionName,
        order: assignment.divisi?.urutan ?? Number.MAX_SAFE_INTEGER,
        photo: assignment.divisi?.fotoUrl || null,
        description: assignment.divisi?.deskripsi || null,
        members: [],
      });
    }
    divisionMap.get(key).members.push(assignment);
  }
  const divisions = [...divisionMap.values()].sort(
    (a, b) => a.order - b.order || a.name.localeCompare(b.name, "id"),
  );

  return (
    <div className="management-page">
      <header className="management-hero" data-enter>
        <div className="management-hero__copy">
          <p className="management-eyebrow">Organisasi mahasiswa</p>
          <h1>Kepengurusan HMPS MHU</h1>
          <p>
            Susunan pengurus dan pembagian divisi pada periode masa jabatan.
          </p>
        </div>
        {period && (
          <div className="management-period-summary">
            <span>{period.isAktif ? "Periode aktif" : "Periode arsip"}</span>
            <strong>{period.nama}</strong>
            <small>
              {period.tahunMulai} — {period.tahunSelesai}
            </small>
          </div>
        )}
      </header>

      <nav
        className="management-period-nav"
        aria-label="Pilih periode kepengurusan"
      >
        <span className="management-period-nav__label">Periode</span>
        <div className="management-period-nav__options">
          {periods.map((item) => (
            <Link
              key={item.id}
              href={
                item.isAktif ? "/kepengurusan" : `/kepengurusan/${item.slug}`
              }
              aria-current={item.id === period?.id ? "page" : undefined}
              className={item.id === period?.id ? "is-active" : ""}
            >
              {item.nama}
              {item.isAktif ? " · Aktif" : ""}
            </Link>
          ))}
        </div>
      </nav>

      {assignments.length === 0 ? (
        <section className="management-empty">
          <h2>Belum ada susunan pengurus</h2>
          <p>Data pengurus untuk periode ini belum tersedia.</p>
        </section>
      ) : (
        <>
          {leaders.length > 0 && (
            <section className="management-section" aria-labelledby="management-leaders-title">
              <header className="management-section__heading">
                <p>Struktur utama</p>
                <h2 id="management-leaders-title">Pimpinan periode ini</h2>
              </header>
              <div className="management-leaders">
                {leaders.map((assignment) => (
                  <PersonCard key={assignment.id} assignment={assignment} featured />
                ))}
              </div>
            </section>
          )}

          {core.length > 0 && (
            <section className="management-section management-section--soft" aria-labelledby="management-core-title">
              <header className="management-section__heading">
                <p>Koordinasi</p>
                <h2 id="management-core-title">Pengurus inti</h2>
              </header>
              <div className="management-core">
                {core.map((assignment) => (
                  <PersonCard key={assignment.id} assignment={assignment} />
                ))}
              </div>
            </section>
          )}

          {divisions.length > 0 && (
            <section className="management-section" aria-labelledby="management-divisions-title">
              <header className="management-section__heading">
                <p>Bidang kerja</p>
                <h2 id="management-divisions-title">Divisi kepengurusan</h2>
              </header>
              <div className="management-divisions">
                {divisions.map((division) => (
                  <article className="management-division" key={division.id}>
                    {division.photo && (
                      <div className="management-division__photo">
                        <Image
                          src={division.photo}
                          alt={`Foto grup ${division.name}`}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="management-division__head">
                      <h3>{division.name}</h3>
                      <span>{division.members.length} anggota</span>
                      {division.description && <p>{division.description}</p>}
                    </div>
                    <div className="management-division__members">
                      {division.members.map((assignment) => (
                        <PersonCard
                          key={assignment.id}
                          assignment={assignment}
                          compact
                        />
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
