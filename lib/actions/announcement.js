"use server";

import {
  createAnnouncement,
  deleteAnnouncement,
  updateAnnouncement,
  getAnnouncementById,
} from "../service/announcement";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/require-admin";
import { CACHE_TAGS } from "@/lib/cache-tags";

function revalidatePublicAnnouncements() {
  updateTag(CACHE_TAGS.announcements);
  revalidatePath("/", "page");
  revalidatePath("/pengumuman", "page");
}

export async function deleteAnnouncementActions(id) {
  await requireAdmin();
  const announ = await getAnnouncementById(id);

  if (!announ) throw new Error("pengumuman tidak ditemukan");

  await deleteAnnouncement(id);
  revalidatePath("/dashboard/pengumuman");
  revalidatePublicAnnouncements();
}

export async function createAnnouncementActions(formData) {
  const session = await requireAdmin();

  const title = formData.get("title");
  const content = formData.get("content");
  const status = formData.get("status");
  const publishedAt = status === "PUBLISHED" ? new Date() : null;

  await createAnnouncement({
    title,
    content,
    status,
    authorId: session.user.id,
    publishedAt,
  });

  revalidatePath("/dashboard/pengumuman");
  revalidatePublicAnnouncements();
  redirect("/dashboard/pengumuman");
}

export async function updateAnnouncementActions(formData) {
  const session = await requireAdmin();
  const id = formData.get("id");
  const announ = await getAnnouncementById(id);

  if (!announ) throw new Error("pengumuman tidak ditemukan");

  const title = formData.get("title");
  const content = formData.get("content");
  const status = formData.get("status");
  const publishedAt = status === "PUBLISHED" ? new Date() : null;

  await updateAnnouncement(id, {
    title,
    content,
    status,
    authorId: session.user.id,
    publishedAt,
  });

  revalidatePath("/dashboard/pengumuman");
  revalidatePublicAnnouncements();
  redirect("/dashboard/pengumuman");
}
