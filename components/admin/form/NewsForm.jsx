"use client";

import AdminFormShell, {
  adminFieldGroupClassName,
  adminFileInputClassName,
  adminFileLabelClassName,
  adminInputClassName,
  adminLabelClassName,
  adminTextareaClassName,
} from "./AdminFormShell";
import { createNewsActions, updateNewsActions } from "@/lib/actions/news";
import Image from "next/image";
import { useState } from "react";
import SubmitButton from "../SubmitButton";

export default function NewsForm({ berita = null }) {
  const isEdit = !!berita;
  const [title, setTitle] = useState(berita?.title || "");
  const [slug, setSlug] = useState(berita?.slug || "");
  const [preview, setPreview] = useState(berita?.thumbnailUrl || null);
  const [fileError, setFileError] = useState("");

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    setSlug(
      e.target.value
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, ""),
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
    if (!allowedTypes.includes(file.type)) {
      setFileError("Format file tidak didukung. Gunakan JPG, PNG, atau WebP.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFileError("Ukuran file maksimal 2 MB.");
      e.target.value = "";
      setPreview(berita?.thumbnailUrl || null);
      return;
    }

    setFileError("");
    setPreview(URL.createObjectURL(file));
  };

  return (
    <AdminFormShell
      title={isEdit ? "Edit berita" : "Tambah berita"}
      description="Lengkapi judul, isi, dan status publikasi berita."
      backHref="/dashboard/berita"
      backLabel="Kembali ke daftar berita"
    >
      <form
        action={isEdit ? updateNewsActions : createNewsActions}
        className="space-y-6"
      >
        {isEdit && <input type="hidden" name="id" value={berita.id} />}

        <div className="grid gap-5 md:grid-cols-2">
          <div className={adminFieldGroupClassName}>
            <label htmlFor="title" className={adminLabelClassName}>
              Judul berita
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={title}
              onChange={handleTitleChange}
              required
              className={adminInputClassName}
            />
          </div>
          <div className={adminFieldGroupClassName}>
            <label htmlFor="slug" className={adminLabelClassName}>
              Slug
            </label>
            <input
              id="slug"
              name="slug"
              type="text"
              value={slug}
              readOnly
              aria-describedby="news-slug-help"
              className={`${adminInputClassName} bg-slate-50 text-slate-600`}
            />
            <p id="news-slug-help" className="text-sm text-slate-600">
              Slug dibuat otomatis dari judul berita.
            </p>
          </div>

          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <label htmlFor="content" className={adminLabelClassName}>
              Isi berita
            </label>
            <textarea
              id="content"
              name="content"
              rows={8}
              defaultValue={berita?.content || ""}
              required
              className={`${adminTextareaClassName} min-h-48`}
            />
          </div>

          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <span className={adminLabelClassName}>Gambar berita</span>
            <input
              type="file"
              id="thumbnail"
              name="thumbnail"
              className={adminFileInputClassName}
              onChange={handleFileChange}
              accept="image/jpeg, image/png, image/webp, image/jpg"
              aria-describedby={`thumbnail-help${fileError ? " thumbnail-error" : ""}`}
              aria-invalid={fileError ? true : undefined}
            />
            <label htmlFor="thumbnail" className={adminFileLabelClassName}>
              {preview ? "Pilih gambar lain" : "Pilih gambar"}
            </label>
            <p id="thumbnail-help" className="text-sm text-slate-600">
              Format JPG, PNG, atau WebP.
            </p>
            {fileError && (
              <p
                id="thumbnail-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {fileError}
              </p>
            )}
            {preview && (
              <Image
                src={preview}
                alt="Pratinjau gambar berita"
                width={480}
                height={320}
                className="mt-2 aspect-[3/2] w-full max-w-sm rounded-xl border border-slate-200 object-cover"
              />
            )}
          </div>

          <div className={adminFieldGroupClassName}>
            <label htmlFor="status" className={adminLabelClassName}>
              Status publikasi
            </label>
            <select
              id="status"
              name="status"
              defaultValue={berita?.status || "DRAFT"}
              className={adminInputClassName}
            >
              <option value="DRAFT">Draf</option>
              <option value="PUBLISHED">Terbit</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-200 pt-5">
          <SubmitButton
            disabled={!!fileError}
            label={isEdit ? "Simpan perubahan" : "Simpan berita"}
          />
        </div>
      </form>
    </AdminFormShell>
  );
}
