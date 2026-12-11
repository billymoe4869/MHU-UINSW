import Image from "next/image";
import Link from "next/link";
import { GoArrowRight } from "react-icons/go";

export default function NewsCard({
  title,
  slug,
  content,
  publishedAt,
  thumbnailUrl,
  author = "Admin",
}) {
  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleDateString("id-Id", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <article className="home-news-card group">
      <Link
        href={`/berita/${slug}`}
        className="home-news-card__image"
        aria-label={`Baca berita: ${title}`}
      >
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={`thumbnail untuk ${title}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="home-news-card__placeholder" aria-hidden="true">
            <svg
              className="size-12 opacity-40"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
            </svg>
          </div>
        )}
      </Link>
      <div className="home-news-card__body">
        <div>
          {formattedDate && (
            <p className="home-card-meta">
              {formattedDate}
            </p>
          )}
          <h3 className="home-card-title line-clamp-2">
            {title}
          </h3>
        </div>
        <Link
          href={`/berita/${slug}`}
          className="home-card-link"
        >
          <span>Baca berita</span>
          <GoArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
