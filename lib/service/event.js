import { prisma } from "@/lib/prisma";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-tags";

export async function getUpcomingEvent(cutoff) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.events);

  return prisma.event.findMany({
    where: { status: "PUBLISHED", eventDate: { gt: cutoff } },
    orderBy: { eventDate: "asc" },
    take: 4,
    select: {
      id: true,
      title: true,
      slug: true,
      eventDate: true,
      location: true,
    },
  });
}

export async function getAllEvent(page = 1) {
  const perPage = 9;

  return prisma.event.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { eventDate: "desc" },
    skip: (page - 1) * perPage,
    take: perPage,
  });
}

export function slugifyEventTitle(title) {
  const slug = String(title)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || "kegiatan";
}

export async function generateEventSlug(title, excludeId = null) {
  const baseSlug = slugifyEventTitle(title);
  let candidate = baseSlug;
  let suffix = 2;

  while (true) {
    const existing = await prisma.event.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });

    if (!existing || existing.id === excludeId) return candidate;
    candidate = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
}

export async function getEventCount() {
  return prisma.event.count({
    where: { status: "PUBLISHED" },
  });
}

export async function getEventBySlug(slug) {
  return prisma.event.findUnique({
    where: { slug },
  });
}

export async function getRecentEvents(excludeId = null, take = 4) {
  return prisma.event.findMany({
    where: {
      status: "PUBLISHED",
      ...(excludeId ? { id: { not: excludeId } } : {}),
    },
    orderBy: [{ eventDate: "asc" }, { createdAt: "desc" }],
    take,
  });
}

export async function getEventById(id) {
  return prisma.event.findUnique({
    where: { id },
  });
}

export async function getAllEventAdmin() {
  return prisma.event.findMany({
    orderBy: { eventDate: "desc" },
  });
}

export async function createEvent(data) {
  return prisma.event.create({
    data,
  });
}

export async function updateEvent(id, data) {
  return prisma.event.update({
    where: { id },
    data,
  });
}

export async function deleteEvent(id) {
  return prisma.event.delete({
    where: { id },
  });
}

export async function countEvent() {
  return prisma.event.count()
}

export async function getUpcomingEventAdmin() {
  return prisma.event.findMany({
    where: { eventDate: { gte: new Date() } },
    orderBy: { eventDate: "asc" },
    take: 5,
  });
}
