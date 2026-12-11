import { getUpcomingEvent } from "@/lib/service/event";
import Link from "next/link";
import EventCardHome from "./card/EventCardHero";

export default async function EventHero() {
  const kegiatan = await getUpcomingEvent();

  return (
    <section className="home-events" aria-labelledby="home-events-title">
      <div className="home-section-heading">
        <h2 id="home-events-title" className="home-section__title">
          Agenda mendatang
        </h2>
        <Link href="/kegiatan" className="home-section__link">
          Semua kegiatan
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      {kegiatan.length === 0 ? (
        <p className="home-empty-state">Belum ada kegiatan mendatang.</p>
      ) : (
        <div className="home-events__list">
          {kegiatan.map((item) => (
            <EventCardHome key={item.id} event={item} />
          ))}
        </div>
      )}
    </section>
  );
}
