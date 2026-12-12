import { prisma } from "@/lib/prisma";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-tags";

const publicAppointmentInclude = {
  anggota: {
    select: {
      id: true,
      nama: true,
      fotoUrl: true,
      deskripsi: true,
    },
  },
  divisi: {
    select: {
      id: true,
      nama: true,
      slug: true,
      urutan: true,
      deskripsi: true,
      fotoUrl: true,
    },
  },
};

function makeSlug(value, fallback) {
  const slug = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return slug || fallback;
}

async function getAvailableSlug(model, value, fallback, excludeId) {
  const baseSlug = makeSlug(value, fallback);
  let slug = baseSlug;
  let suffix = 2;

  while (true) {
    const existing = await model.findUnique({
      where: { slug },
      select: { id: true },
    });

    if (!existing || existing.id === excludeId) return slug;
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
}

export async function getAllAnggota() {
  return prisma.anggota.findMany({
    include: {
      _count: { select: { kepengurusan: true } },
    },
    orderBy: { nama: "asc" },
  });
}

export async function getAnggotaById(id) {
  return prisma.anggota.findUnique({
    where: { id },
    include: {
      _count: { select: { kepengurusan: true } },
      kepengurusan: {
        include: {
          periode: {
            select: {
              id: true,
              nama: true,
              slug: true,
              tahunMulai: true,
              tahunSelesai: true,
              isAktif: true,
            },
          },
          divisi: {
            select: { id: true, nama: true, slug: true },
          },
        },
        orderBy: [{ periode: { tahunMulai: "desc" } }, { urutan: "asc" }],
      },
    },
  });
}

export async function createAnggota(data) {
  return prisma.anggota.create({ data });
}

export async function updateAnggota(id, data) {
  return prisma.anggota.update({
    where: { id },
    data,
  });
}

export async function deleteAnggota(id) {
  return prisma.anggota.delete({ where: { id } });
}

export async function getAllPeriode() {
  return prisma.periode.findMany({
    include: {
      _count: { select: { kepengurusan: true } },
    },
    orderBy: [{ tahunMulai: "desc" }, { tahunSelesai: "desc" }],
  });
}

export async function getActivePeriode() {
  return prisma.periode.findFirst({
    where: { isAktif: true },
  });
}

export async function getPeriodeById(id) {
  return prisma.periode.findUnique({ where: { id } });
}

export async function getPeriodeBySlug(slug) {
  return prisma.periode.findUnique({ where: { slug } });
}

export async function createPeriode(data) {
  const duplicate = await prisma.periode.findFirst({
    where: { nama: { equals: data.nama, mode: "insensitive" } },
    select: { id: true },
  });
  if (duplicate) throw new Error("Nama periode sudah terdaftar.");

  const slug = await getAvailableSlug(prisma.periode, data.nama, "periode");
  return prisma.periode.create({
    data: { ...data, slug, isAktif: false },
  });
}

export async function updatePeriode(id, data) {
  const current = await prisma.periode.findUnique({ where: { id } });
  if (!current) throw new Error("Periode tidak ditemukan.");

  const duplicate = await prisma.periode.findFirst({
    where: {
      id: { not: id },
      nama: { equals: data.nama, mode: "insensitive" },
    },
    select: { id: true },
  });
  if (duplicate) throw new Error("Nama periode sudah digunakan.");

  const slug =
    current.nama === data.nama
      ? current.slug
      : await getAvailableSlug(prisma.periode, data.nama, "periode", id);

  return prisma.periode.update({
    where: { id },
    data: { ...data, slug },
  });
}

export async function deletePeriode(id) {
  const period = await prisma.periode.findUnique({
    where: { id },
    include: { _count: { select: { kepengurusan: true } } },
  });
  if (!period) throw new Error("Periode tidak ditemukan.");

  return prisma.periode.delete({ where: { id } });
}

export async function setActivePeriode(id) {
  return prisma.$transaction(async (transaction) => {
    const period = await transaction.periode.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!period) throw new Error("Periode tidak ditemukan.");

    await transaction.periode.updateMany({
      where: { isAktif: true },
      data: { isAktif: false },
    });
    return transaction.periode.update({
      where: { id },
      data: { isAktif: true },
    });
  });
}

export async function getAllDivisi() {
  return prisma.divisi.findMany({
    include: {
      _count: { select: { kepengurusan: true } },
    },
    orderBy: [{ urutan: "asc" }, { nama: "asc" }],
  });
}

export async function getDivisiById(id) {
  return prisma.divisi.findUnique({
    where: { id },
    include: { _count: { select: { kepengurusan: true } } },
  });
}

export async function createDivisi(data) {
  const duplicate = await prisma.divisi.findFirst({
    where: { nama: { equals: data.nama, mode: "insensitive" } },
    select: { id: true },
  });
  if (duplicate) throw new Error("Nama divisi sudah terdaftar.");

  const slug = await getAvailableSlug(prisma.divisi, data.nama, "divisi");
  return prisma.divisi.create({ data: { ...data, slug } });
}

export async function updateDivisi(id, data) {
  const current = await prisma.divisi.findUnique({ where: { id } });
  if (!current) throw new Error("Divisi tidak ditemukan.");

  const duplicate = await prisma.divisi.findFirst({
    where: {
      id: { not: id },
      nama: { equals: data.nama, mode: "insensitive" },
    },
    select: { id: true },
  });
  if (duplicate) throw new Error("Nama divisi sudah digunakan.");

  const slug =
    current.nama === data.nama
      ? current.slug
      : await getAvailableSlug(prisma.divisi, data.nama, "divisi", id);

  return prisma.divisi.update({
    where: { id },
    data: { ...data, slug },
  });
}

export async function deleteDivisi(id) {
  return prisma.divisi.delete({ where: { id } });
}

export async function getKepengurusanByPeriode(periodeId) {
  return prisma.kepengurusan.findMany({
    where: { periodeId },
    include: {
      ...publicAppointmentInclude,
      periode: {
        select: {
          id: true,
          nama: true,
        },
      },
    },
    orderBy: [{ urutan: "asc" }, { anggota: { nama: "asc" } }],
  });
}

export async function getKepengurusanById(id) {
  return prisma.kepengurusan.findUnique({
    where: { id },
    include: {
      ...publicAppointmentInclude,
      periode: {
        select: {
          id: true,
          nama: true,
          isAktif: true,
          tahunMulai: true,
          tahunSelesai: true,
        },
      },
    },
  });
}

export async function createKepengurusan(data) {
  return prisma.kepengurusan.create({ data });
}

export async function createAnggotaWithKepengurusan(anggotaData, appointmentData) {
  return prisma.$transaction(async (transaction) => {
    const anggota = await transaction.anggota.create({
      data: anggotaData,
    });
    const kepengurusan = await transaction.kepengurusan.create({
      data: { ...appointmentData, anggotaId: anggota.id },
    });
    return { anggota, kepengurusan };
  });
}

export async function updateKepengurusan(id, data) {
  return prisma.kepengurusan.update({
    where: { id },
    data,
  });
}

export async function deleteKepengurusan(id) {
  return prisma.kepengurusan.delete({ where: { id } });
}

export async function countAnggota() {
  return prisma.anggota.count();
}

async function getCachedPublicPeriodeList() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.management);

  return prisma.periode.findMany({
    select: {
      id: true,
      nama: true,
      slug: true,
      tahunMulai: true,
      tahunSelesai: true,
      isAktif: true,
    },
    orderBy: [{ tahunMulai: "desc" }, { tahunSelesai: "desc" }],
  });
}

export async function getPublicPeriodeList() {
  return getCachedPublicPeriodeList();
}

async function getCachedPublicPeriodeBySlug(slug) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.management);

  return prisma.periode.findUnique({
    where: { slug },
    select: {
      id: true,
      nama: true,
      slug: true,
      tahunMulai: true,
      tahunSelesai: true,
      isAktif: true,
    },
  });
}

export async function getPublicPeriodeBySlug(slug) {
  return getCachedPublicPeriodeBySlug(slug);
}

async function getCachedPublicPeriodeWithAppointments(where) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.management);

  return prisma.periode.findFirst({
    where,
    select: {
      id: true,
      nama: true,
      slug: true,
      tahunMulai: true,
      tahunSelesai: true,
      isAktif: true,
      kepengurusan: {
        include: publicAppointmentInclude,
        orderBy: [{ urutan: "asc" }, { anggota: { nama: "asc" } }],
      },
    },
  });
}

export async function getPublicActivePeriodeWithPengurus() {
  return getCachedPublicPeriodeWithAppointments({ isAktif: true });
}

export async function getPublicPeriodeWithPengurusBySlug(slug) {
  return getCachedPublicPeriodeWithAppointments({ slug });
}

async function getCachedPublicKepengurusanByPeriode(periodeId) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.management);

  return prisma.kepengurusan.findMany({
    where: { periodeId },
    include: publicAppointmentInclude,
    orderBy: [{ urutan: "asc" }, { anggota: { nama: "asc" } }],
  });
}

export async function getPublicPengurusByPeriod(periodeId) {
  return getCachedPublicKepengurusanByPeriode(periodeId);
}

async function getCachedPublicHomeKepengurusan() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.management);

  const period = await prisma.periode.findFirst({
    where: { isAktif: true },
    select: {
      kepengurusan: {
        include: publicAppointmentInclude,
        orderBy: [
          { divisiId: "asc" },
          { urutan: "asc" },
          { anggota: { nama: "asc" } },
        ],
        take: 4,
      },
    },
  });

  return period?.kepengurusan ?? [];
}

export async function getPublicHomePengurus() {
  return getCachedPublicHomeKepengurusan();
}
