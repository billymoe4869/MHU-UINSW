import { prisma } from "@/lib/prisma";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-tags";

export async function getLatestProduct() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.products);

  return prisma.product.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
    take: 4,
    select: {
      id: true,
      name: true,
      slug: true,
      imageUrl: true,
      price: true,
    },
  });
}

export async function getAllProduct(page = 1) {
  const perPage = 12;

  return prisma.product.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * perPage,
    take: perPage,
  });
}

export async function getProductBySlug(slug) {
  return prisma.product.findUnique({
    where: { slug, status: "PUBLISHED" },
  });
}

export async function getAllProductAdmin() {
  return prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function getProductById(id) {
  return prisma.product.findUnique({
    where: { id },
  });
}

export async function deleteProduct(id) {
  return prisma.product.delete({
    where: { id },
  });
}

export async function createProduct(data) {
  return prisma.product.create({
    data,
  });
}

export async function updateProduct(id, data) {
  return prisma.product.update({
    where: { id },
    data,
  });
}

export async function countProduct() {
  return prisma.product.count();
}
