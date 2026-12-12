import { supabase, supabaseAdmin } from "@/lib/supabase/supabase";

export function validateImageUpload(file) {
  if (!file.type.startsWith("image/")) {
    throw new Error("file harus berupa gambar");
  }

  if (file.size > 2 * 1024 * 1024) {
    throw new Error("ukuran file maksimal 2 MB");
  }
}

export async function uploadImage(file, bucket, folder = "") {
  const cleanFileName = file.name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "") || "foto";
  const cleanFolder = folder
    .split("/")
    .filter(Boolean)
    .map((part) =>
      part
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .toLowerCase(),
    )
    .filter(Boolean)
    .join("/");
  const fileName = `${Date.now()}-${cleanFileName}`;
  const filePath = cleanFolder ? `${cleanFolder}/${fileName}` : fileName;

  const { error } = await supabaseAdmin.storage
    .from(bucket)
    .upload(filePath, file, {
      cacheControl: "3600",
      contentType: file.type || "application/octet-stream",
      upsert: false,
    });

  if (error) {
    throw new Error(error.message);
  }
  return filePath;
}

export function getPublicUrl(bucket, filePath) {
  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
  return data.publicUrl;
}

export async function deleteImage(bucket, filePath) {
  // Gunakan supabaseAdmin agar penghapusan file lama tidak diblokir RLS
  const { error } = await supabaseAdmin.storage
    .from(bucket)
    .remove([filePath]);

  if (error) throw new Error(error.message);
}