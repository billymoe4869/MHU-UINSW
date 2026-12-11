import { prisma } from "@/lib/prisma";

export async function getLatestNews() {
  return prisma.news.findMany({
    where: {
      status: "PUBLISHED",
    },
    orderBy: {
      publishedAt: "desc",
    },
    take: 3,
  });
}

export async function getAllNews(page = 1, searchTerm = "") {
  const perPage = 9;
  const where = {
    status: "PUBLISHED",
    ...(searchTerm
      ? {
          OR: [
            { title: { contains: searchTerm, mode: "insensitive" } },
            { content: { contains: searchTerm, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  return prisma.news.findMany({
    where,
    orderBy: { publishedAt: "desc" },
    include: { author: { select: { name: true } } },
    skip: (page - 1) * perPage,
    take: perPage,
  });
}

export async function getNewsBySlug(slug) {
  return prisma.news.findUnique({
    where: { slug: slug, status: "PUBLISHED" },
    include: { author: { select: { name: true } } },
  });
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
