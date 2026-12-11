import { prisma } from "@/lib/prisma";
import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-tags";

const publicAssignmentSelect = {
  id: true,
  nama: true,
  deskripsi: true,
  divisiId: true,
  divisiPeriodeId: true,
  divisiNama: true,
  jabatan: true,
  fotoUrl: true,
  tingkat: true,
  urutan: true,
  pengurus: {
    select: { nama: true, fotoUrl: true },
  },
  divisi: {
    select: { nama: true },
  },
  divisiPeriode: {
    select: { nama: true, fotoUrl: true, deskripsi: true },
  },
};

export function makeDivisionSlug(name) {
  const slug = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return slug || "divisi";
}

async function getAvailableDivisionSlug(name, excludeId, client = prisma) {
  const baseSlug = makeDivisionSlug(name);
  let slug = baseSlug;
  let suffix = 2;

  while (true) {
    const existing = await client.divisi.findUnique({
      where: { slug },
      select: { id: true },
    });

    if (!existing || existing.id === excludeId) return slug;
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
}

export async function getAllPengurus() {
  return prisma.pengurus.findMany({
    orderBy: [{ tingkat: "asc" }, { urutan: "asc" }, { nama: "asc" }],
  });
}

export async function getAllDivisi() {
  return prisma.divisi.findMany({
    include: {
      _count: {
        select: { periodeDivisi: true },
      },
    },
    orderBy: [{ urutan: "asc" }, { nama: "asc" }],
  });
}

export async function getDivisiPeriode(periodeId) {
  return prisma.divisiPeriode.findMany({
    where: { periodeId },
    include: { divisi: true },
    orderBy: [{ urutan: "asc" }, { nama: "asc" }],
  });
}

export async function getDivisiById(id) {
  return prisma.divisi.findUnique({ where: { id } });
}

export async function getAllPeriode() {
  return prisma.periodeKepengurusan.findMany({
    include: {
      _count: {
        select: {
          penugasan: true,
          periodeDivisi: true,
        },
      },
    },
    orderBy: [{ urutan: "asc" }, { mulaiPada: "desc" }],
  });
}

export async function getActivePeriode() {
  return prisma.periodeKepengurusan.findFirst({
    where: { isActive: true },
  });
}

export async function getPeriodeById(id) {
  return prisma.periodeKepengurusan.findUnique({
    where: { id },
  });
}

export async function getPeriodeBySlug(slug) {
  return prisma.periodeKepengurusan.findUnique({
    where: { slug },
  });
}

export async function getPengurusByPeriode(periodeId) {
  return prisma.penugasanPengurus.findMany({
    where: { periodeId },
    include: {
      pengurus: true,
      divisi: true,
      divisiPeriode: true,
    },
    orderBy: [{ tingkat: "asc" }, { urutan: "asc" }, { pengurus: { nama: "asc" } }],
  });
}

export async function createPeriode(data) {
  return prisma.periodeKepengurusan.create({ data });
}

export async function updatePeriode(id, data) {
  return prisma.periodeKepengurusan.update({
    where: { id },
    data,
  });
}

export async function deletePeriode(id) {
  return prisma.$transaction(async (transaction) => {
    const period = await transaction.periodeKepengurusan.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            penugasan: true,
            periodeDivisi: true,
          },
        },
      },
    });
    if (!period) throw new Error("Periode kepengurusan tidak ditemukan.");
    if (period._count.penugasan) {
      throw new Error(
        "Periode tidak dapat dihapus selama masih memiliki penugasan anggota.",
      );
    }

    const photoUrls = await transaction.divisiPeriode.findMany({
      where: { periodeId: id },
      select: { fotoUrl: true },
    });
    await transaction.periodeKepengurusan.delete({ where: { id } });
    return {
      period,
      photoUrls: photoUrls.map((item) => item.fotoUrl),
    };
  });
}

export async function setActivePeriode(id) {
  return prisma.$transaction(async (transaction) => {
    await transaction.periodeKepengurusan.updateMany({
      where: { isActive: true },
      data: { isActive: false },
    });
    return transaction.periodeKepengurusan.update({
      where: { id },
      data: { isActive: true },
    });
  });
}

export async function ensureDivisi(name) {
  const existing = await prisma.divisi.findFirst({
    where: { nama: { equals: name, mode: "insensitive" } },
  });
  if (existing) return existing;

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const slug = await getAvailableDivisionSlug(name);
    try {
      return await prisma.divisi.create({
        data: { nama: name, slug },
      });
    } catch (error) {
      if (error?.code !== "P2002") throw error;
      const concurrentlyCreated = await prisma.divisi.findFirst({
        where: { nama: { equals: name, mode: "insensitive" } },
      });
      if (concurrentlyCreated) return concurrentlyCreated;
    }
  }

  throw new Error("Tidak dapat membuat slug unik untuk divisi.");
}

export async function ensureDivisiPeriode(periodeId, division) {
  return prisma.divisiPeriode.upsert({
    where: {
      periodeId_divisiId: {
        periodeId,
        divisiId: division.id,
      },
    },
    update: {},
    create: {
      periodeId,
      divisiId: division.id,
      nama: division.nama,
      slug: division.slug,
      deskripsi: null,
      urutan: division.urutan,
    },
  });
}

export async function saveDivisiPeriode(data) {
  return prisma.$transaction(async (transaction) => {
    const snapshot = await transaction.divisiPeriode.upsert({
      where: {
        periodeId_divisiId: {
          periodeId: data.periodeId,
          divisiId: data.divisiId,
        },
      },
      update: {
        nama: data.nama,
        slug: data.slug,
        deskripsi: data.deskripsi,
        urutan: data.urutan,
        ...(data.fotoUrl ? { fotoUrl: data.fotoUrl } : {}),
      },
      create: {
        periodeId: data.periodeId,
        divisiId: data.divisiId,
        nama: data.nama,
        slug: data.slug,
        deskripsi: data.deskripsi,
        urutan: data.urutan,
        fotoUrl: data.fotoUrl || null,
      },
    });

    await transaction.penugasanPengurus.updateMany({
      where: {
        periodeId: data.periodeId,
        divisiId: data.divisiId,
      },
      data: { divisiPeriodeId: snapshot.id },
    });
    return snapshot;
  });
}

export async function getDivisiPeriodeByPair(periodeId, divisiId) {
  return prisma.divisiPeriode.findUnique({
    where: {
      periodeId_divisiId: { periodeId, divisiId },
    },
    select: { id: true, fotoUrl: true },
  });
}

export async function createDivisi(data) {
  const existing = await prisma.divisi.findFirst({
    where: { nama: { equals: data.nama, mode: "insensitive" } },
    select: { id: true },
  });
  if (existing) throw new Error("Nama divisi sudah terdaftar.");

  const slug = await getAvailableDivisionSlug(data.nama);
  return prisma.divisi.create({ data: { ...data, slug } });
}

export async function updateDivisi(id, data) {
  return prisma.$transaction(async (transaction) => {
    const current = await transaction.divisi.findUnique({ where: { id } });
    if (!current) throw new Error("Data divisi tidak ditemukan.");
    const duplicateName = await transaction.divisi.findFirst({
      where: {
        id: { not: id },
        nama: { equals: data.nama, mode: "insensitive" },
      },
      select: { id: true },
    });
    if (duplicateName) throw new Error("Nama divisi sudah digunakan.");

    const slug =
      current.nama === data.nama
        ? current.slug
        : await getAvailableDivisionSlug(data.nama, id, transaction);

    const updated = await transaction.divisi.update({
      where: { id },
      data: { ...data, slug },
    });

    if (current.nama !== data.nama) {
      await transaction.pengurus.updateMany({
        where: {
          divisi: { equals: current.nama, mode: "insensitive" },
        },
        data: { divisi: data.nama },
      });
    }

    return { current, updated };
  });
}

export async function deleteDivisi(id) {
  return prisma.$transaction(async (transaction) => {
    const current = await transaction.divisi.findUnique({
      where: { id },
      include: {
        periodeDivisi: {
          select: {
            fotoUrl: true,
          },
        },
      },
    });
    if (!current) throw new Error("Data divisi tidak ditemukan.");
    if (current.periodeDivisi.length > 0) {
      throw new Error(
        "Master divisi tidak dapat dihapus karena sudah digunakan pada arsip periode.",
      );
    }

    await transaction.pengurus.updateMany({
      where: {
        divisi: { equals: current.nama, mode: "insensitive" },
      },
      data: { divisi: null },
    });
    await transaction.divisi.delete({ where: { id } });
    return current;
  });
}

export async function getPengurusById(id) {
  return prisma.pengurus.findUnique({
    where: { id },
    include: {
      penugasan: {
        include: {
          periode: true,
          divisi: true,
          divisiPeriode: true,
        },
        orderBy: [{ periode: { mulaiPada: "desc" } }],
      },
    },
  });
}

export async function createPengurus(data) {
  return prisma.pengurus.create({ data });
}

export async function createPengurusWithAssignment(data, periodeId) {
  return prisma.$transaction(async (transaction) => {
    const pengurusData = { ...data };
    delete pengurusData.divisiId;
    delete pengurusData.divisiPeriodeId;
    const pengurus = await transaction.pengurus.create({ data: pengurusData });
    await transaction.penugasanPengurus.create({
      data: {
        periodeId,
        pengurusId: pengurus.id,
        nama: data.nama,
        deskripsi: data.deskripsi || null,
        jabatan: data.jabatan,
        divisiNama: data.divisi,
        fotoUrl: data.fotoUrl || null,
        tingkat: data.tingkat,
        urutan: data.urutan,
        divisiId: data.divisiId || null,
        divisiPeriodeId: data.divisiPeriodeId || null,
      },
    });
    return pengurus;
  });
}

export async function updatePengurus(id, data) {
  return prisma.pengurus.update({
    where: { id },
    data,
  });
}

export async function updatePengurusWithAssignment(id, periodeId, data) {
  return prisma.$transaction(async (transaction) => {
    const pengurusData = { ...data };
    delete pengurusData.divisiId;
    delete pengurusData.divisiPeriodeId;
    const pengurus = await transaction.pengurus.update({
      where: { id },
      data: pengurusData,
    });
    const currentAssignment = await transaction.penugasanPengurus.findFirst({
      where: { periodeId, pengurusId: id },
      select: { id: true },
    });
    const assignmentData = {
      nama: data.nama,
      deskripsi: data.deskripsi || null,
      jabatan: data.jabatan,
      divisiNama: data.divisi,
      fotoUrl: data.fotoUrl || pengurus.fotoUrl,
      tingkat: data.tingkat,
      urutan: data.urutan,
      divisiId: data.divisiId || null,
      divisiPeriodeId: data.divisiPeriodeId || null,
    };
    if (currentAssignment) {
      await transaction.penugasanPengurus.update({
        where: { id: currentAssignment.id },
        data: assignmentData,
      });
    } else {
      await transaction.penugasanPengurus.create({
        data: {
          periodeId,
          pengurusId: id,
          nama: data.nama,
          deskripsi: data.deskripsi || null,
          jabatan: data.jabatan,
          divisiNama: data.divisi,
          fotoUrl: data.fotoUrl || pengurus.fotoUrl,
          tingkat: data.tingkat,
          urutan: data.urutan,
          divisiId: data.divisiId || null,
          divisiPeriodeId: data.divisiPeriodeId || null,
        },
      });
    }
    return pengurus;
  });
}

export async function deletePengurus(id) {
  return prisma.$transaction(async (transaction) => {
    await transaction.penugasanPengurus.deleteMany({
      where: { pengurusId: id },
    });
    return transaction.pengurus.delete({
      where: { id },
    });
  });
}

export async function deletePenugasan(id) {
  return prisma.$transaction(async (transaction) => {
    const assignment = await transaction.penugasanPengurus.findUnique({
      where: { id },
      include: {
        pengurus: {
          select: { id: true, fotoUrl: true },
        },
      },
    });
    if (!assignment) throw new Error("Penugasan pengurus tidak ditemukan.");

    await transaction.penugasanPengurus.delete({ where: { id } });
    const remaining = await transaction.penugasanPengurus.findMany({
      where: { pengurusId: assignment.pengurusId },
      select: { fotoUrl: true },
    });
    const personDeleted = remaining.length === 0;
    if (personDeleted) {
      await transaction.pengurus.delete({
        where: { id: assignment.pengurusId },
      });
    }

    return {
      assignment,
      remainingPhotoUrls: remaining.map((item) => item.fotoUrl),
      personDeleted,
    };
  });
}

export async function countPengurus() {
  return prisma.pengurus.count();
}

export async function getPublicPeriodeList() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.management);

  return prisma.periodeKepengurusan.findMany({
    select: {
      id: true,
      nama: true,
      slug: true,
      mulaiPada: true,
      selesaiPada: true,
      isActive: true,
      urutan: true,
    },
    orderBy: [{ urutan: "asc" }, { mulaiPada: "desc" }],
  });
}

export async function getPublicPeriodeBySlug(slug) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.management);

  return prisma.periodeKepengurusan.findUnique({
    where: { slug },
    select: {
      id: true,
      nama: true,
      slug: true,
      mulaiPada: true,
      selesaiPada: true,
      isActive: true,
      urutan: true,
    },
  });
}

export async function getPublicActivePeriodeWithPengurus() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.management);

  return prisma.periodeKepengurusan.findFirst({
    where: { isActive: true },
    select: {
      id: true,
      nama: true,
      slug: true,
      mulaiPada: true,
      selesaiPada: true,
      isActive: true,
      urutan: true,
      penugasan: {
        orderBy: [
          { tingkat: "asc" },
          { urutan: "asc" },
          { nama: "asc" },
        ],
        select: publicAssignmentSelect,
      },
    },
  });
}

export async function getPublicPeriodeWithPengurusBySlug(slug) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.management);

  return prisma.periodeKepengurusan.findUnique({
    where: { slug },
    select: {
      id: true,
      nama: true,
      slug: true,
      mulaiPada: true,
      selesaiPada: true,
      isActive: true,
      urutan: true,
      penugasan: {
        orderBy: [
          { tingkat: "asc" },
          { urutan: "asc" },
          { nama: "asc" },
        ],
        select: publicAssignmentSelect,
      },
    },
  });
}

export async function getPublicPengurusByPeriod(periodeId) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.management);

  return prisma.penugasanPengurus.findMany({
    where: { periodeId },
    select: publicAssignmentSelect,
    orderBy: [{ tingkat: "asc" }, { urutan: "asc" }, { nama: "asc" }],
  });
}

export async function getPublicHomePengurus() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CACHE_TAGS.management);

  const period = await prisma.periodeKepengurusan.findFirst({
    where: { isActive: true },
    select: {
      penugasan: {
        orderBy: [
          { tingkat: "asc" },
          { urutan: "asc" },
          { nama: "asc" },
        ],
        take: 4,
        select: {
          id: true,
          nama: true,
          jabatan: true,
          fotoUrl: true,
          pengurus: {
            select: {
              nama: true,
              fotoUrl: true,
            },
          },
        },
      },
    },
  });

  return period?.penugasan ?? [];
}
