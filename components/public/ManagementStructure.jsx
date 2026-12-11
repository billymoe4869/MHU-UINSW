"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

const tierTitles = {
  1: "Ketua",
  2: "Pengurus Inti",
  3: "Divisi",
};

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0] || "")
    .join("")
    .toLocaleUpperCase("id-ID");
}

function PersonCard({ person, featured = false }) {
  return (
    <article
      className={`w-full overflow-hidden rounded-2xl border border-sky-100 bg-white ${
        featured ? "max-w-sm" : "max-w-md"
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-sky-100">
        {person.fotoUrl ? (
          <Image
            src={person.fotoUrl}
            alt={`Foto ${person.nama}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
            className="object-cover object-top"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center bg-[linear-gradient(145deg,#eaf5fb,#d7e8f1)] text-5xl font-semibold tracking-tight text-sky-900"
          >
            {getInitials(person.nama)}
          </div>
        )}
      </div>
      <div className="min-h-28 p-4 text-center sm:p-5">
        <h4 className="text-base font-semibold leading-snug text-slate-900">
          {person.nama}
        </h4>
        <p className="mt-1 text-sm leading-5 text-sky-800">{person.jabatan}</p>
      </div>
    </article>
  );
}

function DivisionPhoto({ division, size = "card" }) {
  const sizeClass = size === "modal" ? "aspect-[16/8]" : "aspect-[16/10]";

  return (
    <div
      className={`relative ${sizeClass} overflow-hidden bg-sky-100 ${
        size === "modal" ? "rounded-xl" : ""
      }`}
    >
      {division.fotoUrl ? (
        <Image
          src={division.fotoUrl}
          alt={`Foto grup ${division.nama}`}
          fill
          sizes={
            size === "modal"
              ? "(max-width: 768px) 100vw, 640px"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
          }
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-[linear-gradient(145deg,#eaf5fb,#d7e8f1)] text-4xl font-semibold tracking-tight text-sky-900"
        >
          {getInitials(division.nama)}
        </div>
      )}
    </div>
  );
}

function getCoordinator(members) {
  return [...members].sort((a, b) => {
    const aIsCoordinator = /\bkoordinator\b|\bco\b/i.test(a.jabatan);
    const bIsCoordinator = /\bkoordinator\b|\bco\b/i.test(b.jabatan);
    if (aIsCoordinator !== bIsCoordinator) return aIsCoordinator ? -1 : 1;
    return a.urutan - b.urutan || a.nama.localeCompare(b.nama, "id");
  })[0];
}

export default function ManagementStructure({ people, divisions }) {
  const [activeDivision, setActiveDivision] = useState(null);
  const dialogRef = useRef(null);
  const tiers = useMemo(
    () =>
      [1, 2, 3].map((level) => ({
        level,
        people: people.filter((person) => person.tingkat === level),
      })),
    [people],
  );

  const divisionCards = useMemo(() => {
    const membersByName = new Map();
    for (const person of tiers[2].people) {
      const name = person.divisi?.trim() || "Belum dikelompokkan";
      const key = name.toLocaleLowerCase("id-ID");
      const members = membersByName.get(key) || [];
      members.push(person);
      membersByName.set(key, members);
    }

    const cards = divisions.map((division) => {
      const key = division.nama.trim().toLocaleLowerCase("id-ID");
      const members = membersByName.get(key) || [];
      membersByName.delete(key);
      return { ...division, members };
    });

    for (const members of membersByName.values()) {
      const name = members[0].divisi?.trim() || "Belum dikelompokkan";
      cards.push({
        id: `unlisted-${name}`,
        nama: name,
        fotoUrl: null,
        deskripsi: null,
        members,
      });
    }

    return cards;
  }, [divisions, tiers]);

  useEffect(() => {
    if (activeDivision && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [activeDivision]);

  return (
    <section
      id="struktur-pengurus"
      aria-labelledby="management-structure-title"
      className="scroll-mt-24 border-t border-sky-100 bg-sky-50/60 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-9 max-w-2xl sm:mb-12">
          <p className="mb-3 text-sm font-semibold text-sky-800">
            Organisasi mahasiswa
          </p>
          <h2
            id="management-structure-title"
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Struktur kepengurusan
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Susunan pengurus HMPS Manajemen Haji dan Umrah.
          </p>
        </header>

        {people.length === 0 && divisions.length === 0 ? (
          <p className="rounded-2xl border border-sky-100 bg-white px-5 py-10 text-center text-slate-600">
            Data kepengurusan belum tersedia.
          </p>
        ) : (
          <div className="space-y-0">
            {tiers[0].people.length > 0 && (
              <section aria-labelledby="management-tier-1">
                <h3
                  id="management-tier-1"
                  className="mb-5 text-center text-lg font-semibold text-slate-900"
                >
                  {tierTitles[1]}
                </h3>
                <div className="flex flex-wrap justify-center gap-5">
                  {tiers[0].people.map((person) => (
                    <PersonCard key={person.id} person={person} featured />
                  ))}
                </div>
              </section>
            )}

            {tiers[1].people.length > 0 && (
              <>
                {tiers[0].people.length > 0 && (
                  <div
                    aria-hidden="true"
                    className="mx-auto h-9 w-px bg-sky-300"
                  />
                )}
                <section aria-labelledby="management-tier-2">
                  <h3
                    id="management-tier-2"
                    className="mb-7 text-center text-lg font-semibold text-slate-900"
                  >
                    {tierTitles[2]}
                  </h3>
                  <div className="relative grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-0 sm:pt-8 sm:before:absolute sm:before:left-[10%] sm:before:right-[10%] sm:before:top-0 sm:before:h-px sm:before:bg-sky-300">
                    {tiers[1].people.map((person) => (
                      <div
                        key={person.id}
                        className="relative flex w-full justify-center sm:before:absolute sm:before:bottom-full sm:before:left-1/2 sm:before:h-8 sm:before:w-px sm:before:-translate-x-1/2 sm:before:bg-sky-300"
                      >
                        <PersonCard person={person} />
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {divisionCards.length > 0 && (
              <>
                {(tiers[0].people.length > 0 || tiers[1].people.length > 0) && (
                  <div
                    aria-hidden="true"
                    className="mx-auto h-9 w-px bg-sky-300"
                  />
                )}
                <section aria-labelledby="management-tier-3">
                  <h3
                    id="management-tier-3"
                    className="mb-7 text-center text-lg font-semibold text-slate-900"
                  >
                    {tierTitles[3]}
                  </h3>
                  <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-0 sm:pt-8 sm:before:absolute sm:before:left-[8%] sm:before:right-[8%] sm:before:top-0 sm:before:h-px sm:before:bg-sky-300 lg:grid-cols-3">
                    {divisionCards.map((division) => (
                      <div
                        key={division.id}
                        className="relative flex w-full before:absolute before:bottom-full before:left-1/2 before:h-8 before:w-px before:-translate-x-1/2 before:bg-sky-300"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveDivision(division)}
                          aria-label={`Lihat anggota ${division.nama}, ${division.members.length} orang`}
                          className="group w-full overflow-hidden rounded-2xl border border-sky-100 bg-white text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-800"
                        >
                          <DivisionPhoto division={division} />
                          <span className="block p-4 sm:p-5">
                            <span className="block text-lg font-semibold text-slate-900 group-hover:text-sky-900">
                              {division.nama}
                            </span>
                            <span className="mt-1 block text-sm text-slate-600">
                              {division.members.length} anggota
                            </span>
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActiveDivision(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        aria-labelledby="division-detail-title"
        className="m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60"
      >
        {activeDivision && (
          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-sky-800">
                  Detail divisi
                </p>
                <h2
                  id="division-detail-title"
                  className="mt-1 text-2xl font-bold tracking-tight"
                >
                  {activeDivision.nama}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-slate-200 text-2xl leading-none text-slate-700 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-800"
                aria-label="Tutup detail divisi"
              >
                ×
              </button>
            </div>

            <div className="mt-5">
              <DivisionPhoto division={activeDivision} size="modal" />
            </div>
            {activeDivision.deskripsi && (
              <p className="mt-4 whitespace-pre-line text-base leading-7 text-slate-600">
                {activeDivision.deskripsi}
              </p>
            )}

            {activeDivision.members.length > 0 ? (
              <>
                {(() => {
                  const coordinator = getCoordinator(activeDivision.members);
                  return (
                    <section
                      aria-labelledby="division-coordinator-title"
                      className="mt-6 rounded-xl border border-sky-200 bg-sky-50 p-4 sm:p-5"
                    >
                      <p
                        id="division-coordinator-title"
                        className="text-xs font-bold uppercase tracking-wide text-sky-800"
                      >
                        Koordinator divisi
                      </p>
                      <div className="mt-3 flex items-center gap-4">
                        <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-sky-100">
                          {coordinator.fotoUrl ? (
                            <Image
                              src={coordinator.fotoUrl}
                              alt={`Foto ${coordinator.nama}`}
                              fill
                              sizes="64px"
                              className="object-cover object-top"
                            />
                          ) : (
                            <span className="grid size-full place-items-center font-semibold text-sky-900">
                              {getInitials(coordinator.nama)}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-slate-900">
                            {coordinator.nama}
                          </h3>
                          <p className="mt-1 text-sm text-sky-900">
                            {coordinator.jabatan}
                          </p>
                        </div>
                      </div>
                    </section>
                  );
                })()}

                <section
                  aria-labelledby="division-members-title"
                  className="mt-7"
                >
                  <h3
                    id="division-members-title"
                    className="text-lg font-semibold text-slate-900"
                  >
                    Anggota divisi
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {activeDivision.members.map((person) => (
                      <PersonCard key={person.id} person={person} />
                    ))}
                  </div>
                </section>
              </>
            ) : (
              <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                Belum ada anggota yang terdaftar pada divisi ini.
              </p>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
