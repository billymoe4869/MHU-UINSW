import { getEventBySlug, getEventById, getRecentEvents } from "@/lib/service/event";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MdLocationOn, MdCalendarToday } from "react-icons/md";

export default async function DetailKegiatan({ params }) {
  const { slug } = await params;
  let event = await getEventBySlug(slug);

  if (!event) event = await getEventById(slug);

  if (!event || event.status !== "PUBLISHED") notFound();

  const recentEvents = await getRecentEvents(event.id, 4);

  const formattedDate = new Date(event.eventDate).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const formattedTime = new Date(event.eventDate).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="w-full bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-8 sm:px-6 md:py-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14 lg:px-8">
        <article className="min-w-0">
          <Link
            href="/kegiatan"
            className="mb-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sky-900 transition hover:text-sky-700"
          >
            <span aria-hidden="true">←</span>
            Kembali ke kegiatan
          </Link>

          <header className="mb-7">
            <p className="mb-3 text-sm font-semibold text-sky-800">
              Kegiatan MHU
            </p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {event.title}
            </h1>
            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:flex-wrap sm:items-center">
              <div className="flex items-center gap-2">
                <MdCalendarToday className="size-4 text-sky-700" />
                <time dateTime={event.eventDate.toISOString()}>
                  {formattedDate}, {formattedTime}
                </time>
              </div>
              {event.location && (
                <div className="flex items-center gap-2">
                  <MdLocationOn className="size-4 text-sky-700" />
                  <span>{event.location}</span>
                </div>
              )}
            </div>
          </header>

          {event.imageUrl ? (
            <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-sky-50">
              <Image
                src={event.imageUrl}
                alt={`Foto kegiatan ${event.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
                priority
              />
            </div>
          ) : (
            <div
              className="mb-8 flex min-h-52 items-end rounded-2xl bg-[linear-gradient(135deg,#07395f_0%,#087ab5_100%)] p-6 sm:min-h-64"
              aria-label={`Tanggal kegiatan ${formattedDate}`}
            >
              <time
                dateTime={event.eventDate.toISOString()}
                className="flex items-end gap-3 text-white"
              >
                <span className="text-6xl font-bold leading-none">
                  {new Date(event.eventDate).getDate()}
                </span>
                <span className="pb-1 text-sm font-semibold uppercase">
                  {new Date(event.eventDate).toLocaleDateString("id-ID", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </time>
            </div>
          )}

          <div className="whitespace-pre-line text-base leading-8 text-slate-700 md:text-lg md:leading-9">
            {event.description}
          </div>
        </article>

        <aside className="h-fit border-t border-sky-100 pt-7 lg:border-t-0 lg:pt-0">
          <p className="mb-2 text-sm font-semibold text-sky-800">
            Agenda mendatang
          </p>
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-900">
            Kegiatan lainnya
          </h2>
          <div className="flex flex-col divide-y divide-sky-100">
            {recentEvents.length > 0 ? (
              recentEvents.map((item) => (
                <Link
                  key={item.id}
                  href={`/kegiatan/${item.slug || item.id}`}
                  className="group py-4"
                >
                  <time
                    dateTime={item.eventDate.toISOString()}
                    className="mb-1 block text-xs font-semibold text-sky-700"
                  >
                    {new Date(item.eventDate).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <span className="text-base font-semibold leading-snug text-slate-800 transition group-hover:text-sky-800">
                    {item.title}
                    <span aria-hidden="true" className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              ))
            ) : (
              <p className="py-4 text-sm leading-6 text-slate-600">
                Belum ada kegiatan lain untuk ditampilkan.
              </p>
            )}
          </div>
          <Link
            href="/kegiatan"
            className="mt-5 inline-flex min-h-11 items-center font-semibold text-sky-900 underline decoration-sky-300 underline-offset-4 transition hover:text-sky-700"
          >
            Lihat semua kegiatan
          </Link>
        </aside>
      </div>
    </section>
  );
}
