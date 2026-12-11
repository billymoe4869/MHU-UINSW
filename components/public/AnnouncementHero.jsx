import AnnouncementList from "./AnnouncementList";
import { getLatestAnnouncement } from "@/lib/service/announcement";
import Link from "next/link";

export default async function AnnouncementHero() {
  const announcement = await getLatestAnnouncement();

  return (
    <section
      className="home-announcements"
      aria-labelledby="home-announcements-title"
    >
      <div className="home-section-heading">
        <h2 id="home-announcements-title" className="home-section__title">
          Pengumuman terbaru
        </h2>
        <Link href="/pengumuman" className="home-section__link">
          Arsip pengumuman
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <AnnouncementList data={announcement} variant="home" />
    </section>
  );
}
