import { getAllAnnouncement } from "@/lib/service/announcement";
import { getUpcomingEvent } from "@/lib/service/event";
import AnnouncementList from "@/components/public/AnnouncementList";
import Link from "next/link";
import {
  MdArrowBack,
  MdArrowForward,
  MdCalendarToday,
  MdLocationOn,
  MdSearch,
} from "react-icons/md";

export default async function PengumumanPage({ searchParams }) {
  const params = await searchParams;
  const requestedPage = Number(params?.page);
  const currentPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
  const searchTerm =
    typeof params?.q === "string" ? params.q.trim().slice(0, 100) : "";

  const [pengumuman, kegiatan] = await Promise.all([
    getAllAnnouncement(currentPage, searchTerm),
    getUpcomingEvent(),
  ]);
  const perPage = 10;
  const hasNextPage = pengumuman.length === perPage;
  const [featuredAnnouncement, ...otherAnnouncements] =
    currentPage === 1 ? pengumuman : [null, ...pengumuman];
  const pageHref = (page) =>
    `/pengumuman?${searchTerm ? `q=${encodeURIComponent(searchTerm)}&` : ""}page=${page}`;
  const formattedDate = (date) =>
    new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <header className="mb-9 border-b border-sky-100 pb-7 md:mb-12 md:pb-9">
          <p className="mb-3 text-sm font-semibold tracking-wide text-sky-800">
            Informasi akademik
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Pengumuman MHU
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
            Informasi resmi Program Studi Manajemen Haji dan Umrah.
          </p>
        </header>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
          <div className="min-w-0">
            <form
              action="/pengumuman"
              method="get"
              role="search"
              className="mb-9 flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="announcement-search" className="sr-only">
                Cari pengumuman
              </label>
              <div className="relative min-w-0 flex-1">
                <MdSearch
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="announcement-search"
                  name="q"
                  type="search"
                  maxLength={100}
                  defaultValue={searchTerm}
                  placeholder="Cari berdasarkan judul"
                  className="min-h-12 w-full rounded-xl border border-slate-300 bg-white pl-12 pr-4 text-base text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-sky-800 focus:ring-2 focus:ring-sky-800/20"
                />
              </div>
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sky-900 px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-sky-800 active:translate-y-px"
              >
                Cari
              </button>
              {searchTerm && (
                <Link
                  href="/pengumuman"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 px-5 text-sm font-semibold text-slate-700 transition hover:border-sky-800 hover:text-sky-900"
                >
                  Hapus pencarian
                </Link>
              )}
            </form>

            {pengumuman.length === 0 ? (
              <div className="rounded-3xl border border-sky-100 bg-sky-50 px-6 py-12 text-center sm:px-10">
                <p className="text-lg font-semibold text-slate-800">
                  {searchTerm
                    ? `Tidak ada pengumuman untuk “${searchTerm}”.`
                    : "Belum ada pengumuman yang dipublikasikan."}
                </p>
                <p className="mx-auto mt-2 max-w-lg text-slate-600">
                  {searchTerm
                    ? "Coba kata kunci lain atau hapus pencarian untuk melihat semua pengumuman."
                    : "Silakan kembali lagi nanti untuk melihat informasi terbaru."}
                </p>
                {searchTerm && (
                  <Link
                    href="/pengumuman"
                    className="mt-5 inline-flex min-h-11 items-center rounded-full bg-sky-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-sky-800"
                  >
                    Lihat semua pengumuman
                  </Link>
                )}
              </div>
            ) : (
              <>
                {featuredAnnouncement && (
                  <section
                    aria-labelledby="featured-announcement-heading"
                    className="mb-10"
                  >
                    <p className="mb-3 text-sm font-semibold text-sky-800">
                      Pengumuman terbaru
                    </p>
                    <details className="group overflow-hidden rounded-3xl bg-sky-950 text-white">
                      <summary className="cursor-pointer list-none p-6 outline-none transition hover:bg-sky-900 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300 sm:p-8">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                          {featuredAnnouncement.publishedAt && (
                            <time
                              dateTime={featuredAnnouncement.publishedAt.toISOString()}
                              className="flex size-[4.5rem] shrink-0 flex-col items-center justify-center rounded-2xl bg-amber-300 text-sky-950"
                            >
                              <span className="text-2xl font-bold leading-none">
                                {new Date(
                                  featuredAnnouncement.publishedAt,
                                ).getDate()}
                              </span>
                              <span className="mt-1 text-[11px] font-bold uppercase">
                                {new Date(
                                  featuredAnnouncement.publishedAt,
                                ).toLocaleDateString("id-ID", {
                                  month: "short",
                                })}
                              </span>
                            </time>
                          )}
                          <div className="min-w-0 flex-1">
                            <h2
                              id="featured-announcement-heading"
                              className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
                            >
                              {featuredAnnouncement.title}
                            </h2>
                            {featuredAnnouncement.publishedAt && (
                              <p className="mt-3 text-sm text-sky-100/80">
                                {formattedDate(featuredAnnouncement.publishedAt)}
                              </p>
                            )}
                          </div>
                          <span className="mt-1 hidden shrink-0 text-sm font-semibold text-amber-200 sm:block">
                            Buka
                            <span
                              aria-hidden="true"
                              className="ml-2 inline-block transition-transform group-open:rotate-90"
                            >
                              →
                            </span>
                          </span>
                        </div>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-200 sm:hidden">
                          Buka pengumuman
                          <span
                            aria-hidden="true"
                            className="transition-transform group-open:rotate-90"
                          >
                            →
                          </span>
                        </span>
                      </summary>
                      <div className="whitespace-pre-line border-t border-white/15 px-6 py-6 text-base leading-7 text-sky-50 sm:px-8 sm:py-7">
                        {featuredAnnouncement.content}
                      </div>
                    </details>
                  </section>
                )}

                {otherAnnouncements.length > 0 && (
                  <section aria-labelledby="announcement-archive-heading">
                    <div className="mb-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="mb-2 text-sm font-semibold text-sky-800">
                          Arsip informasi
                        </p>
                        <h2
                          id="announcement-archive-heading"
                          className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
                        >
                          Pengumuman lainnya
                        </h2>
                      </div>
                      <span className="hidden text-sm text-slate-500 sm:block">
                        Halaman {currentPage}
                      </span>
                    </div>
                    <AnnouncementList
                      data={otherAnnouncements}
                      variant="archive"
                    />
                  </section>
                )}
              </>
            )}

            <nav
              aria-label="Navigasi halaman pengumuman"
              className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-sky-100 pt-7"
            >
              {currentPage > 1 && (
                <Link
                  href={pageHref(currentPage - 1)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-800 hover:text-sky-900"
                >
                  <MdArrowBack aria-hidden="true" className="size-4" />
                  Sebelumnya
                </Link>
              )}
              <span className="px-2 text-sm text-slate-500">
                Halaman {currentPage}
              </span>
              {hasNextPage && (
                <Link
                  href={pageHref(currentPage + 1)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-800 hover:text-sky-900"
                >
                  Selanjutnya
                  <MdArrowForward aria-hidden="true" className="size-4" />
                </Link>
              )}
            </nav>
          </div>

          <aside className="overflow-hidden rounded-3xl border border-sky-100 bg-sky-50">
            <div className="bg-sky-900 px-6 py-5 text-white">
              <p className="text-sm font-semibold text-sky-100">
                Kalender akademik
              </p>
              <h2 className="mt-1 text-xl font-bold">Kegiatan mendatang</h2>
            </div>
            <div className="px-6">
              {kegiatan.length === 0 ? (
                <p className="py-6 text-sm leading-6 text-slate-600">
                  Belum ada kegiatan mendatang yang dipublikasikan.
                </p>
              ) : (
                <ul className="divide-y divide-sky-100">
                  {kegiatan.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/kegiatan/${item.slug || item.id}`}
                        className="group block py-5 transition-colors hover:text-sky-900"
                      >
                        <p className="font-semibold leading-snug text-slate-900 group-hover:text-sky-800">
                          {item.title}
                        </p>
                        <div className="mt-3 flex items-start gap-2 text-sm text-slate-600">
                          <MdCalendarToday className="mt-0.5 size-4 shrink-0 text-sky-700" />
                          <time dateTime={item.eventDate.toISOString()}>
                            {formattedDate(item.eventDate)}
                            {" · "}
                            {new Date(item.eventDate).toLocaleTimeString(
                              "id-ID",
                              { hour: "2-digit", minute: "2-digit" },
                            )}
                          </time>
                        </div>
                        {item.location && (
                          <div className="mt-2 flex items-start gap-2 text-sm text-slate-600">
                            <MdLocationOn className="mt-0.5 size-4 shrink-0 text-sky-700" />
                            <span>{item.location}</span>
                          </div>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <Link
                href="/kegiatan"
                className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sky-900 transition hover:text-sky-700"
              >
                Lihat semua kegiatan
                <MdArrowForward aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
