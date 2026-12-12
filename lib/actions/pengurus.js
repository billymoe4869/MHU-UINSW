"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { requireAdmin } from "@/lib/auth/require-admin";
import {
  createAnggota,
  createAnggotaWithKepengurusan,
  createDivisi,
  createKepengurusan,
  createPeriode,
  deleteAnggota,
  deleteDivisi,
  deleteKepengurusan,
  deletePeriode,
  getAnggotaById,
  getDivisiById,
  getKepengurusanById,
  getPeriodeById,
  setActivePeriode,
  updateAnggota,
  updateDivisi,
  updateKepengurusan,
  updatePeriode,
} from "@/lib/service/pengurus";
import {
  deleteImage,
  getPublicUrl,
  uploadImage,
} from "@/lib/supabase/storage";
import { getStoragePathUrl } from "@/lib/utils/storage";

const photoBucket = "pengurus";
const allowedPhotoTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const maximumPhotoSize = 2 * 1024 * 1024;
const quickAddMemberValue = "__new_member__";

function requireText(formData, name, label) {
  const value = formData.get(name);
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${label} wajib diisi.`);
  }
  return value.trim();
}

function optionalText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function readNonNegativeInteger(formData, name, label) {
  const rawValue = formData.get(name);
  if (typeof rawValue !== "string" || !rawValue.trim()) {
    throw new Error(`${label} wajib diisi.`);
  }
  const value = Number(rawValue);
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new Error(`${label} harus berupa bilangan bulat nol atau lebih.`);
  }
  return value;
}

function readYear(formData, name, label) {
  const value = readNonNegativeInteger(formData, name, label);
  if (value < 1900 || value > 2200) {
    throw new Error(`${label} harus berada antara 1900 dan 2200.`);
  }
  return value;
}

function readPhoto(formData, fieldName = "foto") {
  const file = formData.get(fieldName);
  if (!file || typeof file === "string" || file.size === 0) return null;
  if (!allowedPhotoTypes.has(file.type)) {
    throw new Error("Foto harus berformat JPG, PNG, atau WebP.");
  }
  if (file.size > maximumPhotoSize) {
    throw new Error("Ukuran foto maksimal 2 MB.");
  }
  return file;
}

function revalidatePengurusPages() {
  updateTag(CACHE_TAGS.management);
  revalidatePath("/");
  revalidatePath("/profil");
  revalidatePath("/kepengurusan", "page");
  revalidatePath("/kepengurusan/[slug]", "page");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/pengurus");
  revalidatePath("/dashboard/pengurus/anggota");
  revalidatePath("/dashboard/pengurus/anggota/[id]", "page");
  revalidatePath("/dashboard/pengurus/anggota/[id]/edit", "page");
  revalidatePath("/dashboard/pengurus/divisi");
  revalidatePath("/dashboard/pengurus/divisi/[id]", "page");
  revalidatePath("/dashboard/pengurus/periode");
}

async function removeUploadedPhoto(filePath) {
  try {
    await deleteImage(photoBucket, filePath);
  } catch (cleanupError) {
    console.error("Gagal membersihkan foto yang tidak terpakai.", cleanupError);
  }
}

async function photoIsReferenced(photoUrl) {
  const [member, division] = await Promise.all([
    prisma.anggota.findFirst({
      where: { fotoUrl: photoUrl },
      select: { id: true },
    }),
    prisma.divisi.findFirst({
      where: { fotoUrl: photoUrl },
      select: { id: true },
    }),
  ]);
  return Boolean(member || division);
}

async function removePhotoIfUnused(photoUrl) {
  if (!photoUrl || (await photoIsReferenced(photoUrl))) return;
  await deleteImage(photoBucket, getStoragePathUrl(photoUrl, photoBucket));
}

async function uploadPhoto(file, folder) {
  if (!file) return null;
  const filePath = await uploadImage(file, photoBucket, folder);
  return {
    filePath,
    photoUrl: getPublicUrl(photoBucket, filePath),
  };
}

function makeMemberData(formData, fotoUrl) {
  return {
    nama: requireText(formData, "nama", "Nama anggota"),
    deskripsi: optionalText(formData, "deskripsi"),
    ...(fotoUrl !== undefined ? { fotoUrl } : {}),
  };
}

function makeDivisionData(formData, fotoUrl) {
  return {
    nama: requireText(formData, "nama", "Nama divisi"),
    urutan: readNonNegativeInteger(formData, "urutan", "Urutan"),
    deskripsi: optionalText(formData, "deskripsi"),
    ...(fotoUrl !== undefined ? { fotoUrl } : {}),
  };
}

function makeAppointmentData(formData) {
  const divisiId = formData.get("divisiId");
  return {
    periodeId: requireText(formData, "periodeId", "Periode"),
    divisiId: typeof divisiId === "string" && divisiId.trim()
      ? divisiId.trim()
      : null,
    jabatan: requireText(formData, "jabatan", "Jabatan"),
    urutan: readNonNegativeInteger(formData, "urutan", "Urutan"),
  };
}

export async function createAnggotaAction(formData) {
  await requireAdmin();
  const file = readPhoto(formData);
  const uploaded = await uploadPhoto(file, "anggota");

  try {
    await createAnggota(
      makeMemberData(formData, uploaded?.photoUrl ?? null),
    );
  } catch (error) {
    if (uploaded) await removeUploadedPhoto(uploaded.filePath);
    throw error;
  }

  revalidatePengurusPages();
  redirect("/dashboard/pengurus/anggota");
}

export async function updateAnggotaAction(formData) {
  await requireAdmin();
  const id = requireText(formData, "id", "ID anggota");
  const current = await getAnggotaById(id);
  if (!current) throw new Error("Anggota tidak ditemukan.");

  const file = readPhoto(formData);
  const removeFoto = formData.get("removeFoto") === "on" && !file;
  const uploaded = await uploadPhoto(file, "anggota");
  const fotoUrl = uploaded?.photoUrl ?? (removeFoto ? null : undefined);

  try {
    await updateAnggota(id, makeMemberData(formData, fotoUrl));
  } catch (error) {
    if (uploaded) await removeUploadedPhoto(uploaded.filePath);
    throw error;
  }

  if (current.fotoUrl && current.fotoUrl !== fotoUrl && fotoUrl !== undefined) {
    await removePhotoIfUnused(current.fotoUrl);
  }

  revalidatePengurusPages();
}

export async function deleteAnggotaAction(id) {
  await requireAdmin();
  const current = await getAnggotaById(id);
  if (!current) throw new Error("Anggota tidak ditemukan.");

  await deleteAnggota(id);
  await removePhotoIfUnused(current.fotoUrl);
  revalidatePengurusPages();
}

export async function createDivisiAction(formData) {
  await requireAdmin();
  const file = readPhoto(formData, "fotoDivisi");
  const uploaded = await uploadPhoto(file, "divisi");

  try {
    await createDivisi(makeDivisionData(formData, uploaded?.photoUrl ?? null));
  } catch (error) {
    if (uploaded) await removeUploadedPhoto(uploaded.filePath);
    throw error;
  }

  revalidatePengurusPages();
}

export async function updateDivisiAction(formData) {
  await requireAdmin();
  const id = requireText(formData, "id", "ID divisi");
  const current = await getDivisiById(id);
  if (!current) throw new Error("Divisi tidak ditemukan.");

  const file = readPhoto(formData, "fotoDivisi");
  const removeFoto = formData.get("removeFoto") === "on" && !file;
  const uploaded = await uploadPhoto(file, "divisi");
  const fotoUrl = uploaded?.photoUrl ?? (removeFoto ? null : undefined);

  try {
    await updateDivisi(id, makeDivisionData(formData, fotoUrl));
  } catch (error) {
    if (uploaded) await removeUploadedPhoto(uploaded.filePath);
    throw error;
  }

  if (current.fotoUrl && current.fotoUrl !== fotoUrl && fotoUrl !== undefined) {
    await removePhotoIfUnused(current.fotoUrl);
  }
  revalidatePengurusPages();
}

export async function deleteDivisiAction(id) {
  await requireAdmin();
  const division = await getDivisiById(id);
  if (!division) throw new Error("Divisi tidak ditemukan.");

  await deleteDivisi(id);
  await removePhotoIfUnused(division.fotoUrl);
  revalidatePengurusPages();
}

export async function createKepengurusanAction(formData) {
  await requireAdmin();
  const appointment = makeAppointmentData(formData);
  const anggotaId = requireText(formData, "anggotaId", "Anggota");
  const [period, division] = await Promise.all([
    getPeriodeById(appointment.periodeId),
    appointment.divisiId
      ? getDivisiById(appointment.divisiId)
      : Promise.resolve(true),
  ]);
  if (!period) throw new Error("Periode tidak ditemukan.");
  if (!division) throw new Error("Divisi tidak ditemukan.");

  const uploaded =
    anggotaId === quickAddMemberValue
      ? await uploadPhoto(readPhoto(formData), "anggota")
      : null;

  try {
    if (anggotaId === quickAddMemberValue) {
      const anggotaData = makeMemberData(formData, uploaded?.photoUrl ?? null);
      await createAnggotaWithKepengurusan(anggotaData, appointment);
    } else {
      const member = await prisma.anggota.findUnique({
        where: { id: anggotaId },
        select: { id: true },
      });
      if (!member) throw new Error("Anggota tidak ditemukan.");

      await createKepengurusan({ ...appointment, anggotaId });
    }
  } catch (error) {
    if (uploaded) await removeUploadedPhoto(uploaded.filePath);
    if (error?.code === "P2002") {
      throw new Error("Penempatan jabatan yang sama sudah terdaftar.");
    }
    throw error;
  }

  revalidatePengurusPages();
  redirect(`/dashboard/pengurus?periode=${appointment.periodeId}`);
}

export async function updateKepengurusanAction(formData) {
  await requireAdmin();
  const id = requireText(formData, "id", "ID penempatan");
  const current = await getKepengurusanById(id);
  if (!current) throw new Error("Penempatan jabatan tidak ditemukan.");

  const appointment = makeAppointmentData(formData);
  if (appointment.periodeId !== current.periodeId) {
    throw new Error("Periode penempatan tidak dapat diubah dari formulir edit.");
  }
  const anggotaId = requireText(formData, "anggotaId", "Anggota");
  const [member, period, division] = await Promise.all([
    prisma.anggota.findUnique({
      where: { id: anggotaId },
      select: { id: true },
    }),
    getPeriodeById(appointment.periodeId),
    appointment.divisiId
      ? getDivisiById(appointment.divisiId)
      : Promise.resolve(true),
  ]);
  if (!member) throw new Error("Anggota tidak ditemukan.");
  if (!period) throw new Error("Periode tidak ditemukan.");
  if (!division) throw new Error("Divisi tidak ditemukan.");

  try {
    await updateKepengurusan(id, { ...appointment, anggotaId });
  } catch (error) {
    if (error?.code === "P2002") {
      throw new Error("Penempatan jabatan yang sama sudah terdaftar.");
    }
    throw error;
  }

  revalidatePengurusPages();
  redirect(`/dashboard/pengurus?periode=${appointment.periodeId}`);
}

export async function deleteKepengurusanAction(id) {
  await requireAdmin();
  const appointment = await getKepengurusanById(id);
  if (!appointment) throw new Error("Penempatan jabatan tidak ditemukan.");

  await deleteKepengurusan(id);
  revalidatePengurusPages();
}

export async function createPeriodeAction(formData) {
  await requireAdmin();
  const nama = requireText(formData, "nama", "Nama periode");
  const tahunMulai = readYear(formData, "tahunMulai", "Tahun mulai");
  const tahunSelesai = readYear(formData, "tahunSelesai", "Tahun selesai");

  if (tahunSelesai < tahunMulai) {
    throw new Error("Tahun selesai tidak boleh sebelum tahun mulai.");
  }

  const period = await createPeriode({ nama, tahunMulai, tahunSelesai });
  if (formData.get("isAktif") === "on") await setActivePeriode(period.id);

  revalidatePengurusPages();
  redirect("/dashboard/pengurus/periode");
}

export async function updatePeriodeAction(formData) {
  await requireAdmin();
  const id = requireText(formData, "id", "ID periode");
  const nama = requireText(formData, "nama", "Nama periode");
  const tahunMulai = readYear(formData, "tahunMulai", "Tahun mulai");
  const tahunSelesai = readYear(formData, "tahunSelesai", "Tahun selesai");

  if (tahunSelesai < tahunMulai) {
    throw new Error("Tahun selesai tidak boleh sebelum tahun mulai.");
  }

  await updatePeriode(id, { nama, tahunMulai, tahunSelesai });
  revalidatePengurusPages();
}

export async function deletePeriodeAction(id) {
  await requireAdmin();
  const period = await getPeriodeById(id);
  if (!period) throw new Error("Periode tidak ditemukan.");

  const periodCount = await prisma.periode.count();
  if (period.isAktif && periodCount > 1) {
    throw new Error("Jadikan periode lain sebagai aktif sebelum menghapus ini.");
  }

  await deletePeriode(id);
  revalidatePengurusPages();
}

export async function setActivePeriodeAction(id) {
  await requireAdmin();
  await setActivePeriode(id);
  revalidatePengurusPages();
}
