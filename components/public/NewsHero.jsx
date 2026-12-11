import NewsCard from "./card/NewsCard";
import Link from "next/link";
import { getLatestNews } from "@/lib/service/news";

export default async function NewsHero() {
  const berita = await getLatestNews();
  return (
    <section className="home-news" aria-labelledby="home-news-title">
      <div className="home-section__inner">
        <div className="home-section-heading">
          <div>
            <p className="home-section__eyebrow">Kabar terbaru</p>
            <h2 id="home-news-title" className="home-section__title">
              Berita dari MHU
            </h2>
          </div>
          <Link href="/berita" className="home-section__link">
            Lihat semua berita
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        {berita.length > 0 ? (
          <div className="home-news__grid">
            {berita.map((data) => (
              <NewsCard
                key={data.id}
                title={data.title}
                slug={data.slug}
                thumbnailUrl={data.thumbnailUrl}
                publishedAt={data.publishedAt}
                content={data.content}
              />
            ))}
          </div>
        ) : (
          <p className="home-empty-state">Belum ada berita untuk ditampilkan.</p>
        )}
      </div>
    </section>
  );
}
