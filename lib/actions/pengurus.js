"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { requireAdmin } from "@/lib/auth/require-admin";
import {
  createDivisi,
  createPengurus,
  deleteDivisi,
  deletePengurus,
  deletePenugasan,
  ensureDivisi,
  getPengurusById,
  getPeriodeById,
  getPeriodeBySlug,
  getDivisiById,
  getDivisiPeriodeByPair,
  createPeriode,
  deletePeriode,
  ensureDivisiPeriode,
  makeDivisionSlug,
  saveDivisiPeriode,
  setActivePeriode,
  updateDivisi,
  updatePeriode,
  updatePengurus,
  createPengurusWithAssignment,
  updatePengurusWithAssignment,
} from "@/lib/service/pengurus";
import {
  deleteImage,
  getPublicUrl,
  uploadImage,
} from "@/lib/supabase/storage";
import { getStoragePathUrl } from "@/lib/utils/storage";

const photoBucket = "pengurus";
const divisionPhotoBucket = "pengurus";
const allowedPhotoTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const maximumPhotoSize = 2 * 1024 * 1024;

function requireText(formData, name, label) {
  const value = formData.get(name);
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${label} wajib diisi.`);
  }
  return value.trim();
}

function readOrder(formData, name, label) {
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

function readDate(formData, name, label) {
  const rawValue = requireText(formData, name, label);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(rawValue)) {
    throw new Error(`${label} tidak valid.`);
  }
  const value = new Date(`${rawValue}T00:00:00.000Z`);
  if (
    Number.isNaN(value.getTime()) ||
    value.toISOString().slice(0, 10) !== rawValue
  ) {
    throw new Error(`${label} tidak valid.`);
  }
  return { rawValue, date: value };
}

function readTier(formData) {
  const value = Number(formData.get("tingkat"));
  if (![1, 2, 3].includes(value)) {
    throw new Error("Pilih tingkat kepengurusan yang tersedia.");
  }
  return value;
}

function readPhoto(formData) {
  const file = formData.get("foto");
  if (!file || typeof file === "string" || file.size === 0) return null;
  if (!allowedPhotoTypes.has(file.type)) {
    throw new Error("Foto harus berformat JPG, PNG, atau WebP.");
  }
  if (file.size > maximumPhotoSize) {
    throw new Error("Ukuran foto maksimal 2 MB.");
  }
  return file;
}

function readDivisionPhoto(formData) {
  const file = formData.get("fotoDivisi");
  if (!file || typeof file === "string" || file.size === 0) return null;
  if (!allowedPhotoTypes.has(file.type)) {
    throw new Error("Foto divisi harus berformat JPG, PNG, atau WebP.");
  }
  if (file.size > maximumPhotoSize) {
    throw new Error("Ukuran foto divisi maksimal 2 MB.");
  }
  return file;
}

function getPengurusData(formData) {
  const tingkat = readTier(formData);
  const divisi = formData.get("divisi");
  const divisionName =
    typeof divisi === "string" && divisi.trim() ? divisi.trim() : null;
  if (tingkat === 3 && !divisionName) {
    throw new Error("Nama divisi wajib diisi untuk pengurus tingkat 3.");
  }

  return {
    nama: requireText(formData, "nama", "Nama"),
    jabatan: requireText(formData, "jabatan", "Jabatan"),
    divisi: tingkat === 3 ? divisionName : null,
    tingkat,
    urutan: readOrder(formData, "urutan", "Urutan"),
    deskripsi: optionalText(formData, "deskripsi"),
  };
}

function getDivisiData(formData) {
  return {
    nama: requireText(formData, "nama", "Nama divisi"),
    urutan: readOrder(formData, "urutan", "Urutan"),
  };
}

function optionalText(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" && value.trim() ? value.trim() : null;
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
  revalidatePath("/dashboard/pengurus/divisi");
  revalidatePath("/dashboard/pengurus/periode");
}

async function removeUploadedPhoto(filePath) {
  try {
    await deleteImage(photoBucket, filePath);
  } catch (cleanupError) {
    console.error("Gagal membersihkan foto pengurus yang tidak terpakai.", cleanupError);
  }
}

export async function createPengurusAction(formData) {
  await requireAdmin();
  const data = getPengurusData(formData);
  let divisionRecord = null;
  if (data.divisi) {
    divisionRecord = await ensureDivisi(data.divisi);
    data.divisi = divisionRecord.nama;
    data.divisiId = divisionRecord.id;
  }
  const periodeId = requireText(formData, "periodeId", "Periode kepengurusan");
  const periode = await getPeriodeById(periodeId);
  if (!periode) throw new Error("Periode kepengurusan tidak ditemukan.");
  if (data.divisiId) {
    const divisionPeriod = await ensureDivisiPeriode(
      periodeId,
      divisionRecord,
    );
    data.divisiPeriodeId = divisionPeriod.id;
  }
  const file = readPhoto(formData);
  let uploadedPath = null;

  if (file) {
    uploadedPath = await uploadImage(
      file,
      photoBucket,
      `periode/${periode.slug}/pengurus`,
    );
    data.fotoUrl = getPublicUrl(photoBucket, uploadedPath);
  }

  try {
    await createPengurusWithAssignment(data, periodeId);
  } catch (error) {
    if (uploadedPath) await removeUploadedPhoto(uploadedPath);
    throw error;
  }

  revalidatePengurusPages();
  redirect(`/dashboard/pengurus/anggota?periode=${periodeId}`);
}

export async function updatePengurusAction(formData) {
  await requireAdmin();
  const id = requireText(formData, "id", "ID pengurus");
  const currentPengurus = await getPengurusById(id);
  if (!currentPengurus) throw new Error("Data pengurus tidak ditemukan.");

  const data = getPengurusData(formData);
  let divisionRecord = null;
  if (data.divisi) {
    divisionRecord = await ensureDivisi(data.divisi);
    data.divisi = divisionRecord.nama;
    data.divisiId = divisionRecord.id;
  }
  const periodeId = requireText(formData, "periodeId", "Periode kepengurusan");
  const periode = await getPeriodeById(periodeId);
  if (!periode) throw new Error("Periode kepengurusan tidak ditemukan.");
  if (!currentPengurus.penugasan.some((item) => item.periodeId === periodeId)) {
    throw new Error("Anggota tidak terdaftar pada periode yang dipilih.");
  }
  if (data.divisiId) {
    const divisionPeriod = await ensureDivisiPeriode(
      periodeId,
      divisionRecord,
    );
    data.divisiPeriodeId = divisionPeriod.id;
  }
  const file = readPhoto(formData);
  let uploadedPath = null;

  if (file) {
    uploadedPath = await uploadImage(
      file,
      photoBucket,
      `periode/${periode.slug}/pengurus`,
    );
    data.fotoUrl = getPublicUrl(photoBucket, uploadedPath);
  }

  try {
    await updatePengurusWithAssignment(id, periodeId, data);
  } catch (error) {
    if (uploadedPath) await removeUploadedPhoto(uploadedPath);
    throw error;
  }

  revalidatePengurusPages();

  if (uploadedPath) {
    const updatedPengurus = await getPengurusById(id);
    const retainedUrls = new Set([
      updatedPengurus?.fotoUrl,
      ...(updatedPengurus?.penugasan || []).map(
        (assignment) => assignment.fotoUrl,
      ),
    ]);
    const oldUrls = new Set([
      currentPengurus.fotoUrl,
      ...currentPengurus.penugasan.map(
        (assignment) => assignment.fotoUrl,
      ),
    ]);
    for (const oldUrl of oldUrls) {
      if (!oldUrl || retainedUrls.has(oldUrl)) continue;
      await deleteImage(
        photoBucket,
        getStoragePathUrl(oldUrl, photoBucket),
      );
    }
  }

  redirect(`/dashboard/pengurus/anggota?periode=${periodeId}`);
}

export async function deletePengurusAction(id) {
  await requireAdmin();
  const currentPengurus = await getPengurusById(id);
  if (!currentPengurus) throw new Error("Data pengurus tidak ditemukan.");

  await deletePengurus(id);
  revalidatePengurusPages();

  const fileUrls = new Set([
    currentPengurus.fotoUrl,
    ...currentPengurus.penugasan.map((assignment) => assignment.fotoUrl),
  ]);
  for (const fileUrl of fileUrls) {
    if (!fileUrl) continue;
    await deleteImage(
      photoBucket,
      getStoragePathUrl(fileUrl, photoBucket),
    );
  }
}

export async function deletePenugasanAction(id) {
  await requireAdmin();
  const result = await deletePenugasan(id);
  const retainedUrls = new Set(result.remainingPhotoUrls);
  if (!result.personDeleted) {
    retainedUrls.add(result.assignment.pengurus.fotoUrl);
  }
  const removableUrls = new Set([result.assignment.fotoUrl]);
  if (result.personDeleted) {
    removableUrls.add(result.assignment.pengurus.fotoUrl);
  }

  for (const fileUrl of removableUrls) {
    if (!fileUrl || retainedUrls.has(fileUrl)) continue;
    await deleteImage(photoBucket, getStoragePathUrl(fileUrl, photoBucket));
  }

  revalidatePengurusPages();
  revalidatePath("/kepengurusan", "page");
  revalidatePath("/kepengurusan/[slug]", "page");
}

export async function createDivisiAction(formData) {
  await requireAdmin();
  const data = getDivisiData(formData);
  await createDivisi(data);

  revalidatePengurusPages();
}

export async function updateDivisiAction(formData) {
  await requireAdmin();
  const id = requireText(formData, "id", "ID divisi");
  const data = getDivisiData(formData);
  await updateDivisi(id, data);

  revalidatePengurusPages();
}

export async function saveDivisiPeriodeAction(formData) {
  await requireAdmin();

  const periodeId = requireText(formData, "periodeId", "Periode kepengurusan");
  const divisiId = requireText(formData, "divisiId", "Master divisi");
  const periode = await getPeriodeById(periodeId);
  const division = await getDivisiById(divisiId);
  if (!periode) throw new Error("Periode kepengurusan tidak ditemukan.");
  if (!division) throw new Error("Master divisi tidak ditemukan.");

  const nama = requireText(formData, "nama", "Nama divisi periode");
  const oldSnapshot = await getDivisiPeriodeByPair(periodeId, divisiId);
  const file = readDivisionPhoto(formData);
  let uploadedPath = null;
  const data = {
    periodeId,
    divisiId,
    nama,
    slug: makeDivisionSlug(nama),
    deskripsi: optionalText(formData, "deskripsi"),
    urutan: readOrder(formData, "urutan", "Urutan"),
  };

  if (file) {
    uploadedPath = await uploadImage(
      file,
      divisionPhotoBucket,
      `periode/${periode.slug}/divisi/${division.id}`,
    );
    data.fotoUrl = getPublicUrl(divisionPhotoBucket, uploadedPath);
  }

  let snapshot;
  try {
    snapshot = await saveDivisiPeriode(data);
  } catch (error) {
    if (uploadedPath) await removeDivisionPhoto(uploadedPath);
    throw error;
  }

  revalidatePengurusPages();
  revalidatePath("/kepengurusan", "page");
  revalidatePath("/kepengurusan/[slug]", "page");

  if (file && oldSnapshot?.fotoUrl && oldSnapshot.fotoUrl !== snapshot.fotoUrl) {
    const [otherSnapshot, masterDivision] = await Promise.all([
      prisma.divisiPeriode.findFirst({
        where: { fotoUrl: oldSnapshot.fotoUrl, id: { not: snapshot.id } },
        select: { id: true },
      }),
      prisma.divisi.findFirst({
        where: { fotoUrl: oldSnapshot.fotoUrl },
        select: { id: true },
      }),
    ]);
    if (!otherSnapshot && !masterDivision) {
      await deleteImage(
        divisionPhotoBucket,
        getStoragePathUrl(oldSnapshot.fotoUrl, divisionPhotoBucket),
      );
    }
  }
}

export async function deleteDivisiAction(id) {
  await requireAdmin();
  const division = await deleteDivisi(id);
  revalidatePengurusPages();

  const fileUrls = new Set([
    division.fotoUrl,
    ...division.periodeDivisi.map((snapshot) => snapshot.fotoUrl),
  ]);
  for (const fileUrl of fileUrls) {
    if (!fileUrl) continue;
    await deleteImage(
      divisionPhotoBucket,
      getStoragePathUrl(fileUrl, divisionPhotoBucket),
    );
  }
}

async function removeDivisionPhoto(filePath) {
  try {
    await deleteImage(divisionPhotoBucket, filePath);
  } catch (cleanupError) {
    console.error(
      "Gagal membersihkan foto divisi yang tidak terpakai.",
      cleanupError,
    );
  }
}

function makePeriodSlug(name) {
  return (
    name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "periode"
  );
}

export async function createPeriodeAction(formData) {
  await requireAdmin();
  const nama = requireText(formData, "nama", "Nama periode");
  const mulaiPada = readDate(formData, "mulaiPada", "Tanggal mulai");
  const selesaiPada = readDate(formData, "selesaiPada", "Tanggal selesai");
  const urutan = readOrder(formData, "urutan", "Urutan");
  const isActive = formData.get("isActive") === "on";

  if (selesaiPada.rawValue < mulaiPada.rawValue) {
    throw new Error("Tanggal selesai tidak boleh mendahului tanggal mulai.");
  }

  const baseSlug = makePeriodSlug(nama);
  let slug = baseSlug;
  let suffix = 2;
  while (await getPeriodeBySlug(slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const created = await createPeriode({
    nama,
    slug,
    mulaiPada: mulaiPada.date,
    selesaiPada: selesaiPada.date,
    urutan,
    isActive,
  });

  if (isActive) {
    await setActivePeriode(created.id);
  }

  revalidatePengurusPages();
  redirect("/dashboard/pengurus/periode");
}

export async function updatePeriodeAction(formData) {
  await requireAdmin();
  const id = requireText(formData, "id", "ID periode");
  const nama = requireText(formData, "nama", "Nama periode");
  const mulaiPada = readDate(formData, "mulaiPada", "Tanggal mulai");
  const selesaiPada = readDate(formData, "selesaiPada", "Tanggal selesai");
  const urutan = readOrder(formData, "urutan", "Urutan");

  if (selesaiPada.rawValue < mulaiPada.rawValue) {
    throw new Error("Tanggal selesai tidak boleh mendahului tanggal mulai.");
  }

  await updatePeriode(id, {
    nama,
    mulaiPada: mulaiPada.date,
    selesaiPada: selesaiPada.date,
    urutan,
  });
  revalidatePengurusPages();
  revalidatePath("/kepengurusan", "page");
  revalidatePath("/kepengurusan/[slug]", "page");
}

export async function deletePeriodeAction(id) {
  await requireAdmin();
  const { photoUrls } = await deletePeriode(id);
  for (const fileUrl of new Set(photoUrls)) {
    if (!fileUrl) continue;
    const [snapshotReference, masterReference] = await Promise.all([
      prisma.divisiPeriode.findFirst({
        where: { fotoUrl: fileUrl },
        select: { id: true },
      }),
      prisma.divisi.findFirst({
        where: { fotoUrl: fileUrl },
        select: { id: true },
      }),
    ]);
    if (snapshotReference || masterReference) continue;
    await deleteImage(
      divisionPhotoBucket,
      getStoragePathUrl(fileUrl, divisionPhotoBucket),
    );
  }
  revalidatePengurusPages();
  revalidatePath("/kepengurusan", "page");
  revalidatePath("/kepengurusan/[slug]", "page");
}

export async function setActivePeriodeAction(id) {
  await requireAdmin();
  const periode = await getPeriodeById(id);
  if (!periode) throw new Error("Periode kepengurusan tidak ditemukan.");
  await setActivePeriode(id);
  revalidatePengurusPages();
}
