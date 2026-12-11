import { prisma } from "@/lib/prisma";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-tags";

export async function getLatestAnnouncement() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.announcements);

  return prisma.announcement.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { publishedAt: "desc" },
    take: 3,
    select: {
      id: true,
      title: true,
      content: true,
      publishedAt: true,
    },
  });
}

export async function getAllAnnouncement(page = 1, search = "") {
  const perPage = 10;

  return prisma.announcement.findMany({
    where: {
      status: "PUBLISHED",
      title: search ? { contains: search, mode: "insensitive" } : undefined,
    },
    orderBy: { publishedAt: "desc" },
    skip: (page - 1) * perPage,
    take: perPage,
  });
}

export async function getAllAnnouncementAdmin() {
  return prisma.announcement.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function deleteAnnouncement(id) {
  return prisma.announcement.delete({
    where: { id },
  });
}

export async function getAnnouncementById(id) {
  return prisma.announcement.findUnique({
    where: { id },
  });
}

export async function createAnnouncement(data) {
  return prisma.announcement.create({
    data,
  });
}

export async function updateAnnouncement(id, data) {
  return prisma.announcement.update({
    where: { id },
    data,
  });
}

export async function countAnnouncement() {
  return prisma.announcement.count();
}

export async function getRecentAnnounAdmin() {
  return prisma.announcement.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });
}
