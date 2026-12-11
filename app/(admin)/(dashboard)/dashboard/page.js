import { auth } from "@/auth";
import {
  countAnnouncement,
  getRecentAnnounAdmin,
} from "@/lib/service/announcement";
import { countEvent, getUpcomingEventAdmin } from "@/lib/service/event";
import { countNews, getRecentNewsAdmin } from "@/lib/service/news";
import { countProduct } from "@/lib/service/product";
import { getMonthlyContentStats } from "@/lib/service/stats";
import ContentChart from "@/components/admin/ContentChart";
import Link from "next/link";
import {
  MdAdd,
  MdArrowForward,
  MdArticle,
  MdAccountTree,
  MdCampaign,
  MdEvent,
  MdShoppingBag,
} from "react-icons/md";
import { countPengurus } from "@/lib/service/pengurus";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function RecentContentPanel({ title, href, editHref, items, emptyText, icon: Icon }) {
  return (
    <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <h3 className="truncate text-base font-semibold text-slate-900">
            {title}
          </h3>
        </div>
        <Link
          href={href}
          className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-lg px-2 text-sm font-medium text-blue-800 transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Semua <MdArrowForward aria-hidden="true" />
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="rounded-xl bg-slate-50 px-4 py-6 text-sm text-slate-600">
          {emptyText}
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {items.map((item) => {
            const isPublished = item.status === "PUBLISHED";

            return (
              <li key={item.id}>
                <Link
                  href={`${editHref}/${item.id}/edit`}
                  className="flex min-h-16 items-center justify-between gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-700"
                >
                  <span className="min-w-0">
                    <span className="line-clamp-2 block text-sm font-medium leading-5 text-slate-800">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[13px] text-slate-600">
                      {dateFormatter.format(item.createdAt)}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[13px] font-medium ${
                      isPublished
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {isPublished ? "Terbit" : "Draf"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default async function Dashboard() {
  const session = await auth();

  const [
    berita,
    pengumuman,
    kegiatan,
    pengurus,
    produk,
    recentNews,
    recentAnnoun,
    upcomingEvent,
    monthlyStats,
  ] = await Promise.all([
    countNews(),
    countAnnouncement(),
    countEvent(),
    countPengurus(),
    countProduct(),
    getRecentNewsAdmin(),
    getRecentAnnounAdmin(),
    getUpcomingEventAdmin(),
    getMonthlyContentStats(),
  ]);

  const totalContent = berita + pengumuman + kegiatan + pengurus + produk;
  const stats = [
    {
      label: "Berita",
      count: berita,
      href: "/dashboard/berita",
      icon: MdArticle,
      tone: "bg-sky-50 text-sky-800",
    },
    {
      label: "Pengumuman",
      count: pengumuman,
      href: "/dashboard/pengumuman",
      icon: MdCampaign,
      tone: "bg-amber-50 text-amber-900",
    },
    {
      label: "Kegiatan",
      count: kegiatan,
      href: "/dashboard/kegiatan",
      icon: MdEvent,
      tone: "bg-emerald-50 text-emerald-800",
    },
    {
      label: "Pengurus",
      count: pengurus,
      href: "/dashboard/pengurus",
      icon: MdAccountTree,
      tone: "bg-sky-50 text-sky-900",
    },
    {
      label: "Produk",
      count: produk,
      href: "/dashboard/produk",
      icon: MdShoppingBag,
      tone: "bg-teal-50 text-teal-900",
    },
  ];

  const contentDistribution = stats.map(({ label, count }) => ({
    name: label,
    value: count,
  }));

  const quickActions = [
    {
      label: "Tambah berita",
      href: "/dashboard/berita/tambah",
      icon: MdArticle,
    },
    {
      label: "Tambah pengumuman",
      href: "/dashboard/pengumuman/tambah",
      icon: MdCampaign,
    },
    {
      label: "Tambah kegiatan",
      href: "/dashboard/kegiatan/tambah",
      icon: MdEvent,
    },
    {
      label: "Tambah pengurus",
      href: "/dashboard/pengurus/tambah",
      icon: MdAccountTree,
    },
    {
      label: "Tambah produk",
      href: "/dashboard/produk/tambah",
      icon: MdShoppingBag,
    },
  ];

  return (
    <section className="mx-auto w-full max-w-[1600px] space-y-8">
      <header className="flex flex-col gap-5 rounded-2xl bg-[#1E40AF] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div>
          <p className="mb-2 text-sm font-medium text-blue-100">
            Dashboard admin
          </p>
          <h1 className="text-2xl font-semibold leading-tight sm:text-3xl">
            Selamat datang, {session?.user?.name || "Admin"}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
            Ringkasan dan pintasan untuk mengelola konten website MHU.
          </p>
        </div>
        <Link
          href="/dashboard/berita/tambah"
          className="cta-button inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-lg px-5 py-3 text-base font-semibold sm:w-auto"
        >
          <MdAdd className="size-5" aria-hidden="true" />
          Buat konten
        </Link>
      </header>

      <section aria-label="Ringkasan jumlah konten">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Ringkasan konten
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Total {totalContent} data di semua kategori
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-label={`${item.label}: ${item.count}. Buka pengelolaan ${item.label.toLowerCase()}`}
                className="group min-w-0 rounded-2xl border border-slate-200 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium text-slate-600">
                    {item.label}
                  </span>
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${item.tone}`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
                  {item.count}
                </p>
                <p className="mt-1 text-[13px] font-medium text-slate-600">
                  Lihat data{" "}
                  <span className="text-blue-800" aria-hidden="true">
                    →
                  </span>
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="quick-actions-title">
        <div className="mb-4">
          <h2
            id="quick-actions-title"
            className="text-lg font-semibold text-slate-900"
          >
            Pintasan
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Langsung mulai menambahkan konten baru.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {quickActions.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="cta-button group flex min-h-20 min-w-0 items-center gap-3 rounded-2xl p-3 hover:-translate-y-0.5 hover:shadow-md sm:p-4"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-black/5 text-black">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 text-sm font-semibold leading-5 text-black">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <ContentChart
        monthlyData={monthlyStats}
        contentDistribution={contentDistribution}
      />

      <section
        aria-labelledby="recent-content-title"
        className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(280px,1fr)]"
      >
        <div className="min-w-0">
          <div className="mb-4">
            <h2
              id="recent-content-title"
              className="text-lg font-semibold text-slate-900"
            >
              Konten terbaru
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Buka item untuk langsung mengubah detailnya.
            </p>
          </div>
          <div className="grid min-w-0 gap-4 md:grid-cols-2">
            <RecentContentPanel
              title="Berita"
              href="/dashboard/berita"
              editHref="/dashboard/berita"
              items={recentNews}
              emptyText="Belum ada berita."
              icon={MdArticle}
            />
            <RecentContentPanel
              title="Pengumuman"
              href="/dashboard/pengumuman"
              editHref="/dashboard/pengumuman"
              items={recentAnnoun}
              emptyText="Belum ada pengumuman."
              icon={MdCampaign}
            />
          </div>
        </div>

        <section
          aria-labelledby="upcoming-events-title"
          className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                <MdEvent className="size-5" aria-hidden="true" />
              </span>
              <h2
                id="upcoming-events-title"
                className="text-base font-semibold text-slate-900"
              >
                Kegiatan mendatang
              </h2>
            </div>
            <Link
              href="/dashboard/kegiatan"
              aria-label="Lihat semua kegiatan"
              className="flex size-11 shrink-0 items-center justify-center rounded-lg text-blue-800 transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <MdArrowForward aria-hidden="true" />
            </Link>
          </div>

          {upcomingEvent.length === 0 ? (
            <p className="rounded-xl bg-slate-50 px-4 py-6 text-sm text-slate-600">
              Belum ada kegiatan terjadwal.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {upcomingEvent.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/dashboard/kegiatan/${item.id}/edit`}
                    className="flex min-h-16 items-center gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-700"
                  >
                    <span className="flex size-11 shrink-0 flex-col items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                      <span className="text-sm font-bold leading-4">
                        {new Date(item.eventDate).getDate()}
                      </span>
                      <span className="text-[13px] font-medium uppercase leading-4">
                        {new Date(item.eventDate).toLocaleDateString("id-ID", {
                          month: "short",
                        })}
                      </span>
                    </span>
                    <span className="min-w-0">
                      <span className="line-clamp-2 block text-sm font-medium leading-5 text-slate-800">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[13px] text-slate-600">
                        {dateFormatter.format(item.eventDate)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </section>
    </section>
  );
}
