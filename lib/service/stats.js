import { prisma } from "@/lib/prisma";

export async function getMonthlyContentStats() {
  const firstMonth = new Date();
  firstMonth.setUTCDate(1);
  firstMonth.setUTCHours(0, 0, 0, 0);
  firstMonth.setUTCMonth(firstMonth.getUTCMonth() - 6);

  const [news, announcements, events, pengurus, products] = await Promise.all([
    prisma.news.findMany({
      where: { createdAt: { gte: firstMonth } },
      select: { createdAt: true },
    }),
    prisma.announcement.findMany({
      where: { createdAt: { gte: firstMonth } },
      select: { createdAt: true },
    }),
    prisma.event.findMany({
      where: { createdAt: { gte: firstMonth } },
      select: { createdAt: true },
    }),
    prisma.pengurus.findMany({
      where: { createdAt: { gte: firstMonth } },
      select: { createdAt: true },
    }),
    prisma.product.findMany({
      where: { createdAt: { gte: firstMonth } },
      select: { createdAt: true },
    }),
  ]);

  const countsByMonth = new Map();
  const months = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(firstMonth);
    date.setUTCMonth(date.getUTCMonth() + index);
    const key = `${date.getUTCFullYear()}-${String(
      date.getUTCMonth() + 1,
    ).padStart(2, "0")}`;

    countsByMonth.set(key, 0);

    return {
      key,
      bulan: date.toLocaleDateString("id-ID", {
      month: "short",
      year: "numeric",
        timeZone: "UTC",
      }),
    };
  });

  for (const item of [
    ...news,
    ...announcements,
    ...events,
    ...pengurus,
    ...products,
  ]) {
    const date = item.createdAt;
    const key = `${date.getUTCFullYear()}-${String(
      date.getUTCMonth() + 1,
    ).padStart(2, "0")}`;

    if (countsByMonth.has(key)) {
      countsByMonth.set(key, countsByMonth.get(key) + 1);
    }
  }

  return months.map(({ key, bulan }) => ({
    bulan,
    jumlah: countsByMonth.get(key),
  }));
}
