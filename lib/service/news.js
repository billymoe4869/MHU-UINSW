import { prisma } from "@/lib/prisma";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-tags";

async function getCachedLatestNews() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.news);

  return prisma.news.findMany({
    where: {
      status: "PUBLISHED",
    },
    orderBy: {
      publishedAt: "desc",
    },
    take: 3,
    select: {
      id: true,
      title: true,
      slug: true,
      thumbnailUrl: true,
      publishedAt: true,
    },
  });
}

async function getCachedRelatedNews() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.news);

  return prisma.news.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    take: 3,
    select: {
      id: true,
      title: true,
      slug: true,
    },
  });
}

async function getCachedNewsPage(page) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.news);

  const perPage = 9;
  return prisma.news.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      thumbnailUrl: true,
      publishedAt: true,
      content: true,
      author: { select: { name: true } },
    },
    skip: (page - 1) * perPage,
    take: perPage,
  });
}

export async function getLatestNews() {
  return getCachedLatestNews();
}

export async function getRelatedNews() {
  return getCachedRelatedNews();
}

export async function getAllNews(page = 1, searchTerm = "") {
  const perPage = 9;
  if (!searchTerm) return getCachedNewsPage(page);

  const where = {
    status: "PUBLISHED",
    OR: [
      { title: { contains: searchTerm, mode: "insensitive" } },
      { content: { contains: searchTerm, mode: "insensitive" } },
    ],
  };

  return prisma.news.findMany({
    where,
    orderBy: { publishedAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      thumbnailUrl: true,
      publishedAt: true,
      content: true,
      author: { select: { name: true } },
    },
    skip: (page - 1) * perPage,
    take: perPage,
  });
}

async function getCachedNewsBySlug(slug) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.news);

  return prisma.news.findUnique({
    where: { slug: slug, status: "PUBLISHED" },
    select: {
      id: true,
      title: true,
      slug: true,
      content: true,
      thumbnailUrl: true,
      publishedAt: true,
      author: { select: { name: true } },
    },
  });
}

export async function getNewsBySlug(slug) {
  return getCachedNewsBySlug(slug);
}

export async function getAllNewsAdmin() {
  return prisma.news.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function deleteNews(id) {
  return prisma.news.delete({
    where: { id },
  });
}

export async function getNewsById(id) {
  return prisma.news.findUnique({
    where: { id },
  });
}

export async function createNews(data) {
  return prisma.news.create({
    data,
  });
}

export async function updateNews(id, data) {
  return prisma.news.update({
    where: { id },
    data,
  });
}

export async function countNews() {
  return prisma.news.count();
}

export async function getRecentNewsAdmin() {
  return prisma.news.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });
}
