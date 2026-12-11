import Image from "next/image";
import Link from "next/link";
import { MdLocationOn, MdCalendarToday } from "react-icons/md";

export default function EventCard({ event }) {
  const formattedDate = new Date(event.eventDate).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const formattedTime = new Date(event.eventDate).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const eventHref = `/kegiatan/${event.slug || event.id}`;
  const day = new Date(event.eventDate).getDate();
  const month = new Date(event.eventDate).toLocaleDateString("id-ID", {
    month: "short",
  });

  return (
    <Link
      href={eventHref}
      className="group block h-full overflow-hidden rounded-2xl border border-sky-100 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-lg"
      aria-label={`Lihat kegiatan ${event.title}`}
    >
      <article className="h-full">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-sky-900">
          {event.imageUrl ? (
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="absolute inset-0 flex items-end p-5" aria-hidden="true">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,#07395f_0%,#087ab5_100%)]" />
              <time
                dateTime={new Date(event.eventDate).toISOString()}
                className="relative flex size-20 flex-col items-center justify-center rounded-xl bg-white text-sky-950"
              >
                <span className="text-3xl font-bold leading-none">{day}</span>
                <span className="mt-1 text-xs font-semibold uppercase">{month}</span>
              </time>
            </div>
          )}
        </div>

        <div className="p-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-sky-800">
            Kegiatan MHU
          </p>
          <h2 className="line-clamp-2 text-xl font-bold leading-snug text-slate-900">
            {event.title}
          </h2>

          <div className="mt-4 flex items-start gap-2 text-sm text-slate-600">
            <MdCalendarToday className="mt-0.5 size-4 shrink-0 text-sky-700" />
            <span>
              {formattedDate}, {formattedTime}
            </span>
          </div>

          {event.location && (
            <div className="mt-2 flex items-start gap-2 text-sm text-slate-600">
              <MdLocationOn className="mt-0.5 size-4 shrink-0 text-sky-700" />
              <span className="line-clamp-2">{event.location}</span>
            </div>
          )}
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-900">
            Lihat kegiatan
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </article>
    </Link>
  );
}
