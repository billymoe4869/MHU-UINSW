import { cacheLife } from "next/cache";
import { prisma } from "@/lib/prisma";

const staticPaths = [
  "/",
  "/profil",
  "/berita",
  "/kegiatan",
  "/kepengurusan",
  "/pengumuman",
  "/produk",
];

export default async function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!siteUrl) {
    throw new Error("NEXT_PUBLIC_SITE_URL harus diatur untuk membuat sitemap.");
  }

  return getSitemap(siteUrl);
}

async function getSitemap(siteUrl) {
  "use cache";
  cacheLife("minutes");

  const baseUrl = new URL(siteUrl);
  const toUrl = (path) => new URL(path, baseUrl).toString();

  const [news, events, products, periods] = await Promise.all([
    prisma.news.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true },
    }),
    prisma.event.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true },
    }),
    prisma.product.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true },
    }),
    prisma.periode.findMany({
      select: { slug: true, updatedAt: true },
    }),
  ]);

  return [
    ...staticPaths.map((path) => ({ url: toUrl(path) })),
    ...news.map(({ slug, updatedAt }) => ({
      url: toUrl(`/berita/${slug}`),
      lastModified: updatedAt,
    })),
    ...events.map(({ slug, updatedAt }) => ({
      url: toUrl(`/kegiatan/${slug}`),
      lastModified: updatedAt,
    })),
    ...products.map(({ slug, updatedAt }) => ({
      url: toUrl(`/produk/${slug}`),
      lastModified: updatedAt,
    })),
    ...periods.map(({ slug, updatedAt }) => ({
      url: toUrl(`/kepengurusan/${slug}`),
      lastModified: updatedAt,
    })),
  ];
}
