import { getAllEvent, getEventCount } from "@/lib/service/event";
import EventCard from "@/components/public/card/EventCard";
import Link from "next/link";
import Image from "next/image";

export default async function KegiatanPage({ searchParams }) {
  const params = await searchParams;
  const requestedPage = Number(params?.page);
  const currentPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
  const perPage = 9;

  const [kegiatan, totalEvents] = await Promise.all([
    getAllEvent(currentPage),
    getEventCount(),
  ]);
  const totalPages = Math.ceil(totalEvents / perPage);
  const [featuredEvent, ...otherEvents] = kegiatan;
  const featuredHref = `/kegiatan/${featuredEvent?.slug || featuredEvent?.id}`;

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <header className="mb-9 border-b border-sky-100 pb-7 md:mb-12 md:pb-9">
          <p className="mb-3 text-sm font-semibold tracking-wide text-sky-800">
            Agenda akademik
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Kegiatan MHU
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
            Agenda, diskusi, pembelajaran lapangan, dan kegiatan Program Studi
            Manajemen Haji dan Umrah.
          </p>
        </header>

        {featuredEvent ? (
          <>
            {currentPage === 1 && (
              <article className="mb-12 grid overflow-hidden rounded-3xl border border-sky-100 bg-sky-50 md:grid-cols-[1.15fr_0.85fr]">
                <Link
                  href={featuredHref}
                  aria-label={`Lihat kegiatan ${featuredEvent.title}`}
                  className="group relative block min-h-64 overflow-hidden bg-sky-900 sm:min-h-80 md:min-h-[25rem]"
                >
                  {featuredEvent.imageUrl ? (
                    <Image
                      src={featuredEvent.imageUrl}
                      alt={`Foto kegiatan ${featuredEvent.title}`}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 58vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-end bg-[linear-gradient(135deg,#07395f_0%,#087ab5_100%)] p-8" aria-hidden="true">
                      <span className="text-7xl font-bold text-white/20">MHU</span>
                    </div>
                  )}
                </Link>
                <div className="flex flex-col justify-center p-6 sm:p-8 md:p-10">
                  <p className="mb-4 text-sm font-semibold text-sky-800">
                    Kegiatan terbaru
                  </p>
                  <time
                    dateTime={featuredEvent.eventDate.toISOString()}
                    className="mb-3 text-sm text-slate-500"
                  >
                    {new Date(featuredEvent.eventDate).toLocaleDateString("id-ID", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
                    <Link
                      href={featuredHref}
                      className="transition-colors hover:text-sky-800"
                    >
                      {featuredEvent.title}
                    </Link>
                  </h2>
                  {featuredEvent.location && (
                    <p className="mt-4 text-base text-slate-600">
                      Lokasi: {featuredEvent.location}
                    </p>
                  )}
                  <Link
                    href={featuredHref}
                    className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-sky-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-sky-800 active:translate-y-px"
                  >
                    Lihat kegiatan
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            )}

            <section aria-labelledby="event-list-heading">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="mb-2 text-sm font-semibold text-sky-800">
                    Daftar kegiatan
                  </p>
                  <h2 id="event-list-heading" className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                    Agenda lainnya
                  </h2>
                </div>
                <span className="hidden text-sm text-slate-500 sm:block">
                  Halaman {currentPage} dari {totalPages || 1}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {(currentPage === 1 ? otherEvents : kegiatan).map((item) => (
                  <EventCard key={item.id} event={item} />
                ))}
              </div>
            </section>
          </>
        ) : (
          <div className="rounded-3xl border border-sky-100 bg-sky-50 px-6 py-12 text-center sm:px-10">
            <p className="text-lg font-semibold text-slate-800">
              Belum ada kegiatan yang dipublikasikan.
            </p>
            <p className="mx-auto mt-2 max-w-lg text-slate-600">
              Silakan kembali lagi nanti untuk melihat agenda terbaru.
            </p>
          </div>
        )}

        <nav
          aria-label="Navigasi halaman kegiatan"
          className="mt-12 flex flex-wrap items-center justify-center gap-3 border-t border-sky-100 pt-7"
        >
          {currentPage > 1 && (
            <Link
              href={`/kegiatan?page=${currentPage - 1}`}
              className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-800 hover:text-sky-900"
            >
              ← Sebelumnya
            </Link>
          )}
          <span className="px-2 text-sm text-slate-500">
            Halaman {currentPage}{totalPages > 0 ? ` dari ${totalPages}` : ""}
          </span>
          {currentPage < totalPages && (
            <Link
              href={`/kegiatan?page=${currentPage + 1}`}
              className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-800 hover:text-sky-900"
            >
              Selanjutnya →
            </Link>
          )}
        </nav>
      </div>
    </section>
  );
}
