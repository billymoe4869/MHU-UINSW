import { prisma } from "@/lib/prisma";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-tags";

export async function getSiteSettings() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.siteSettings);

  return prisma.siteSetting.findUnique({
    where: { id: 1 },
    select: {
      profile: true,
      vision: true,
      mission: true,
      organizationImageUrl: true,
    },
  });
}