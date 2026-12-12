"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  createAnggotaAction,
  updateAnggotaAction,
} from "@/lib/actions/pengurus";
import AdminFormShell, {
  adminFieldGroupClassName,
  adminFileInputClassName,
  adminFileLabelClassName,
  adminInputClassName,
  adminLabelClassName,
  adminTextareaClassName,
} from "./AdminFormShell";
import SubmitButton from "../SubmitButton";

export default function AnggotaForm({
  anggota = null,
  returnHref = "/dashboard/pengurus/anggota",
}) {
  const isEdit = Boolean(anggota);
  const [preview, setPreview] = useState(anggota?.fotoUrl || null);
  const [fileError, setFileError] = useState("");
  const [removePhoto, setRemovePhoto] = useState(false);

  useEffect(() => {
    if (!preview?.startsWith("blob:")) return undefined;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setFileError("Foto harus berformat JPG, PNG, atau WebP.");
      event.target.value = "";
      setPreview(anggota?.fotoUrl || null);
      setRemovePhoto(false);
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFileError("Ukuran foto maksimal 2 MB.");
      event.target.value = "";
      setPreview(anggota?.fotoUrl || null);
      setRemovePhoto(false);
      return;
    }

    setFileError("");
    setRemovePhoto(false);
    setPreview(URL.createObjectURL(file));
  }

  return (
    <AdminFormShell
      title={isEdit ? "Edit data anggota" : "Tambah anggota master"}
      eyebrow="Master anggota"
      description="Satu anggota disimpan satu kali dan dapat memiliki banyak penugasan lintas periode."
      backHref={returnHref}
      backLabel="Kembali ke anggota"
      className="pengurus-admin rounded-3xl bg-[var(--admin-pengurus-canvas)] p-4 sm:p-6"
    >
      <form
        action={isEdit ? updateAnggotaAction : createAnggotaAction}
        className="space-y-6"
      >
        {isEdit && <input type="hidden" name="id" value={anggota.id} />}
        <div className="grid gap-5">
          <div className={adminFieldGroupClassName}>
            <label htmlFor="anggota-nama" className={adminLabelClassName}>
              Nama lengkap
            </label>
            <input
              id="anggota-nama"
              name="nama"
              required
              maxLength={160}
              defaultValue={anggota?.nama || ""}
              className={adminInputClassName}
            />
          </div>
          <div className={adminFieldGroupClassName}>
            <label htmlFor="anggota-deskripsi" className={adminLabelClassName}>
              Biodata singkat (opsional)
            </label>
            <textarea
              id="anggota-deskripsi"
              name="deskripsi"
              rows={4}
              maxLength={500}
              defaultValue={anggota?.deskripsi || ""}
              className={adminTextareaClassName}
            />
          </div>
          <div className={adminFieldGroupClassName}>
            <span className={adminLabelClassName}>Foto anggota</span>
            <input
              type="file"
              id="anggota-foto"
              name="foto"
              className={adminFileInputClassName}
              onChange={handleFileChange}
              accept="image/jpeg, image/png, image/webp"
              aria-describedby={`anggota-foto-help${fileError ? " anggota-foto-error" : ""}`}
              aria-invalid={fileError ? true : undefined}
            />
            <label htmlFor="anggota-foto" className={adminFileLabelClassName}>
              {preview ? "Ubah foto" : "Pilih foto"}
            </label>
            <p id="anggota-foto-help" className="text-sm text-slate-600">
              JPG, PNG, atau WebP; ukuran maksimal 2 MB.
            </p>
            {fileError && (
              <p
                id="anggota-foto-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {fileError}
              </p>
            )}
            {anggota?.fotoUrl && (
              <label className="flex min-h-11 w-fit items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-800">
                <input
                  type="checkbox"
                  name="removeFoto"
                  checked={removePhoto}
                  onChange={(event) => setRemovePhoto(event.target.checked)}
                  className="size-4 accent-red-700"
                />
                Hapus foto anggota saat disimpan
              </label>
            )}
            {preview && !removePhoto && (
              <div className="relative mt-2 aspect-[4/5] w-48 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <Image
                  src={preview}
                  alt={`Pratinjau foto ${anggota?.nama || "anggota"}`}
                  fill
                  unoptimized
                  sizes="192px"
                  className="object-cover object-top"
                />
              </div>
            )}
          </div>
        </div>
        <div className="flex justify-end border-t border-slate-200 pt-5">
          <SubmitButton
            disabled={Boolean(fileError)}
            label={isEdit ? "Simpan biodata" : "Simpan anggota"}
          />
        </div>
      </form>
    </AdminFormShell>
  );
}
