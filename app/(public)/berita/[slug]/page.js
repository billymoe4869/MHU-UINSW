import { getNewsBySlug, getRelatedNews } from "@/lib/service/news";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import NewsShareButtons from "@/components/public/NewsShareButtons";

export default async function page({ params }) {
  const { slug } = await params;
  const [news, recentNews] = await Promise.all([
    getNewsBySlug(slug),
    getRelatedNews(),
  ]);

  if (!news) notFound();

  const formattedDate = news.publishedAt
    ? new Date(news.publishedAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  const relatedNews = recentNews.filter((item) => item.id !== news.id);

  return (
      <section className="w-full bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-8 sm:px-6 md:py-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14 lg:px-8">
          <article className="min-w-0">
            <Link
              href="/berita"
              className="mb-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-sky-900 transition hover:text-sky-700"
            >
              <span aria-hidden="true">←</span>
              Kembali ke berita
            </Link>

            <header className="mb-7">
              <p className="mb-3 text-sm font-semibold text-sky-800">
                Berita MHU
              </p>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                {news.title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
                {formattedDate && (
                  <time dateTime={news.publishedAt.toISOString()}>
                    {formattedDate}
                  </time>
                )}
                {news.author?.name && (
                  <>
                    {formattedDate && <span aria-hidden="true">·</span>}
                    <span>{news.author.name}</span>
                  </>
                )}
              </div>
            </header>

            {news.thumbnailUrl && (
              <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-sky-50">
                <Image
                  src={news.thumbnailUrl}
                  alt={`Foto untuk berita ${news.title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover"
                  priority
                />
              </div>
            )}

            <div className="whitespace-pre-line text-base leading-8 text-slate-700 md:text-lg md:leading-9">
              {news.content}
            </div>

            <NewsShareButtons title={news.title} />
          </article>

          <aside className="h-fit border-t border-sky-100 pt-7 lg:border-t-0 lg:pt-0">
            <p className="mb-2 text-sm font-semibold text-sky-800">
              Kabar terbaru
            </p>
            <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-900">
              Berita lainnya
            </h2>
            <div className="flex flex-col divide-y divide-sky-100">
              {relatedNews.length > 0 ? (
                relatedNews.map((item) => (
                  <Link
                    key={item.id}
                    href={`/berita/${item.slug}`}
                    className="group py-4 text-base font-semibold leading-snug text-slate-800 transition hover:text-sky-800"
                  >
                    {item.title}
                    <span
                      aria-hidden="true"
                      className="ml-2 inline-block transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                ))
              ) : (
                <p className="py-4 text-sm leading-6 text-slate-600">
                  Belum ada berita lain untuk ditampilkan.
                </p>
              )}
            </div>
            <Link
              href="/berita"
              className="mt-5 inline-flex min-h-11 items-center font-semibold text-sky-900 underline decoration-sky-300 underline-offset-4 transition hover:text-sky-700"
            >
              Lihat semua berita
            </Link>
          </aside>
        </div>
    </section>
  );
}
