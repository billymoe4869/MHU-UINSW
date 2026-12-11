import Link from "next/link";

export default function EventCardHome({ event }) {
  const date = new Date(event.eventDate);
  const day = date.getDate();
  const month = date.toLocaleDateString("id-ID", { month: "short" });

  return (
    <Link
      href={`/kegiatan/${event.slug || event.id}`}
      className="home-event-card group"
    >
      <time
        dateTime={date.toISOString().slice(0, 10)}
        className="home-event-card__date"
      >
        <span>{day}</span>
        <span>{month}</span>
      </time>

      <div className="home-event-card__content">
        <h3 className="home-card-title">{event.title}</h3>
        {event.location && (
          <p className="home-card-meta line-clamp-1">
            {event.location}
          </p>
        )}
      </div>
    </Link>
  );
}
