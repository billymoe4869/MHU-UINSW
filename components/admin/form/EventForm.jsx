"use client";

import AdminFormShell, {
  adminFieldGroupClassName,
  adminFileInputClassName,
  adminFileLabelClassName,
  adminInputClassName,
  adminLabelClassName,
  adminTextareaClassName,
} from "./AdminFormShell";
import Image from "next/image";
import { createEventActions, updateEventActions } from "@/lib/actions/event";
import { useState } from "react";
import SubmitButton from "../SubmitButton";

export default function EventForm({ event = null }) {
  const isEdit = !!event;
  const [preview, setPreview] = useState(event?.imageUrl || null);
  const [fileError, setFileError] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileError("");
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

    if (!allowedTypes.includes(file.type)) {
      setFileError("Format file tidak didukung. Gunakan JPG, PNG, atau WebP.");
      e.target.value = "";
      setPreview(event?.imageUrl || null);
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFileError("Ukuran file maksimal 2 MB.");
      e.target.value = "";
      setPreview(event?.imageUrl || null);
      return;
    }

    setPreview(URL.createObjectURL(file));
  };

  return (
    <AdminFormShell
      title={isEdit ? "Edit kegiatan" : "Tambah kegiatan"}
      description="Atur informasi, jadwal, dan publikasi kegiatan."
      backHref="/dashboard/kegiatan"
      backLabel="Kembali ke daftar kegiatan"
    >
      <form
        action={isEdit ? updateEventActions : createEventActions}
        className="space-y-6"
      >
        {isEdit && <input type="hidden" name="id" value={event.id} />}

        <div className="grid gap-5 md:grid-cols-2">
          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <label htmlFor="title" className={adminLabelClassName}>
              Nama kegiatan
            </label>
            <input
              id="title"
              name="title"
              type="text"
              defaultValue={event?.title || ""}
              required
              className={adminInputClassName}
            />
          </div>

          <div className={adminFieldGroupClassName}>
            <label htmlFor="eventDate" className={adminLabelClassName}>
              Tanggal dan waktu
            </label>
            <input
              type="datetime-local"
              id="eventDate"
              name="eventDate"
              defaultValue={
                event?.eventDate
                  ? new Date(event.eventDate).toISOString().slice(0, 16)
                  : ""
              }
              required
              className={adminInputClassName}
            />
          </div>

          <div className={adminFieldGroupClassName}>
            <label htmlFor="location" className={adminLabelClassName}>
              Lokasi
            </label>
            <input
              type="text"
              id="location"
              name="location"
              defaultValue={event?.location || ""}
              className={adminInputClassName}
            />
          </div>

          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <label htmlFor="description" className={adminLabelClassName}>
              Deskripsi kegiatan
            </label>
            <textarea
              id="description"
              name="description"
              rows={6}
              defaultValue={event?.description || ""}
              required
              className={`${adminTextareaClassName} min-h-40`}
            />
          </div>

          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <span className={adminLabelClassName}>Gambar kegiatan</span>
            <input
              type="file"
              id="image"
              name="image"
              className={adminFileInputClassName}
              onChange={handleFileChange}
              accept="image/jpeg, image/png, image/webp, image/jpg"
              aria-describedby={`event-image-help${fileError ? " event-image-error" : ""}`}
              aria-invalid={fileError ? true : undefined}
            />
            <label htmlFor="image" className={adminFileLabelClassName}>
              {preview ? "Pilih gambar lain" : "Pilih gambar"}
            </label>
            <p id="event-image-help" className="text-sm text-slate-600">
              JPG, PNG, atau WebP. Ukuran maksimal 2 MB.
            </p>
            {fileError && (
              <p
                id="event-image-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {fileError}
              </p>
            )}
            {preview && (
              <Image
                src={preview}
                alt="Pratinjau gambar kegiatan"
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
              defaultValue={event?.status || "DRAFT"}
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
            label={isEdit ? "Simpan perubahan" : "Simpan kegiatan"}
          />
        </div>
      </form>
    </AdminFormShell>
  );
}
