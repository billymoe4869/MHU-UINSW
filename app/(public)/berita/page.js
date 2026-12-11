import { getAllNews } from "@/lib/service/news";
import NewsCard2 from "@/components/public/card/NewsCard2";
import Link from "next/link";
import Image from "next/image";

export default async function NewsPage({ searchParams }) {
  const params = await searchParams;
  const requestedPage = Number(params?.page);
  const currentPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
  const searchTerm =
    typeof params?.q === "string" ? params.q.trim().slice(0, 100) : "";
  const perPage = 9;

  const news = await getAllNews(currentPage, searchTerm);
  const hasNextPage = news.length === perPage;
  const [featuredNews, ...otherNews] = news;
  const pageHref = (page) =>
    `/berita?${searchTerm ? `q=${encodeURIComponent(searchTerm)}&` : ""}page=${page}`;

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <header className="mb-9 border-b border-sky-100 pb-7 md:mb-12 md:pb-9">
          <p className="mb-3 text-sm font-semibold tracking-wide text-sky-800">
            Kabar terbaru
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Berita MHU
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
            Informasi dan kabar terbaru seputar Program Studi Manajemen Haji
            dan Umrah.
          </p>
        </header>

        <form
          action="/berita"
          method="get"
          role="search"
          className="mb-10 rounded-2xl border border-sky-100 bg-sky-50 p-4 sm:p-5"
        >
          <label
            htmlFor="news-search"
            className="mb-2 block text-sm font-semibold text-slate-800"
          >
            Cari berita
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="news-search"
              name="q"
              type="search"
              maxLength={100}
              defaultValue={searchTerm}
              placeholder="Masukkan judul atau kata kunci"
              className="min-h-12 min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-sky-800 focus:ring-2 focus:ring-sky-800/20"
            />
            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-sky-900 px-6 text-sm font-semibold text-white transition hover:bg-sky-800 active:translate-y-px"
            >
              Cari berita
            </button>
            {searchTerm && (
              <Link
                href="/berita"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 px-5 text-sm font-semibold text-slate-700 transition hover:border-sky-800 hover:text-sky-900"
              >
                Hapus pencarian
              </Link>
            )}
          </div>
        </form>

        {featuredNews ? (
          <>
            <article className="mb-12 grid overflow-hidden rounded-3xl border border-sky-100 bg-sky-50 md:mb-16 md:grid-cols-[1.15fr_0.85fr]">
              <Link
                href={`/berita/${featuredNews.slug}`}
                aria-label={`Baca berita: ${featuredNews.title}`}
                className="group relative block min-h-64 overflow-hidden bg-sky-100 sm:min-h-80 md:min-h-[25rem]"
              >
                {featuredNews.thumbnailUrl ? (
                  <Image
                    src={featuredNews.thumbnailUrl}
                    alt={`Foto untuk berita ${featuredNews.title}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div
                    className="grid h-full min-h-64 place-items-center text-sky-800/50 sm:min-h-80 md:min-h-[25rem]"
                    aria-hidden="true"
                  >
                    <svg className="size-16" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                    </svg>
                  </div>
                )}
              </Link>
              <div className="flex flex-col justify-center p-6 sm:p-8 md:p-10">
                <p className="mb-4 text-sm font-semibold text-sky-800">
                  Berita terbaru
                </p>
                <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
                  {featuredNews.publishedAt && (
                    <time dateTime={featuredNews.publishedAt.toISOString()}>
                      {new Date(featuredNews.publishedAt).toLocaleDateString(
                        "id-ID",
                        { day: "numeric", month: "long", year: "numeric" },
                      )}
                    </time>
                  )}
                  {featuredNews.author?.name && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{featuredNews.author.name}</span>
                    </>
                  )}
                </div>
                <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
                  <Link
                    href={`/berita/${featuredNews.slug}`}
                    className="transition-colors hover:text-sky-800"
                  >
                    {featuredNews.title}
                  </Link>
                </h2>
                <p className="mt-4 line-clamp-4 text-base leading-7 text-slate-600">
                  {featuredNews.content}
                </p>
                <Link
                  href={`/berita/${featuredNews.slug}`}
                  className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-sky-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-800 active:translate-y-px"
                >
                  Baca berita
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>

            {otherNews.length > 0 && (
              <section aria-labelledby="latest-news-heading">
                <div className="mb-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="mb-2 text-sm font-semibold text-sky-800">
                      Arsip berita
                    </p>
                    <h2
                      id="latest-news-heading"
                      className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
                    >
                      Berita lainnya
                    </h2>
                  </div>
                  <span className="hidden text-sm text-slate-500 sm:block">
                    Halaman {currentPage}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {otherNews.map((item) => (
                    <NewsCard2
                      key={item.id}
                      title={item.title}
                      slug={item.slug}
                      thumbnailUrl={item.thumbnailUrl}
                      publishedAt={item.publishedAt}
                      content={item.content}
                      authorName={item.author?.name}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <div className="rounded-3xl border border-sky-100 bg-sky-50 px-6 py-12 text-center sm:px-10">
            <p className="text-lg font-semibold text-slate-800">
              {searchTerm
                ? `Tidak ada berita yang cocok dengan “${searchTerm}”.`
                : "Belum ada berita yang dipublikasikan."}
            </p>
            <p className="mx-auto mt-2 max-w-lg text-slate-600">
              {searchTerm
                ? "Coba kata kunci lain atau hapus pencarian untuk melihat semua berita."
                : "Silakan kembali lagi nanti untuk membaca kabar terbaru dari Program Studi Manajemen Haji dan Umrah."}
            </p>
            {searchTerm && (
              <Link
                href="/berita"
                className="mt-5 inline-flex min-h-11 items-center rounded-full bg-sky-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-sky-800"
              >
                Lihat semua berita
              </Link>
            )}
          </div>
        )}

        <nav
          aria-label="Navigasi halaman berita"
          className="mt-12 flex flex-wrap items-center justify-center gap-3 border-t border-sky-100 pt-7"
        >
          {currentPage > 1 && (
            <Link
              href={pageHref(currentPage - 1)}
              className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-800 hover:text-sky-900"
            >
              ← Sebelumnya
            </Link>
          )}

          <span className="px-2 text-sm text-slate-500">
            Halaman {currentPage}
          </span>

          {hasNextPage && (
            <Link
              href={pageHref(currentPage + 1)}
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
