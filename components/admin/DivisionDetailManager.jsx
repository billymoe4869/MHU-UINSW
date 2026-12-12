"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { deleteDivisiAction, updateDivisiAction } from "@/lib/actions/pengurus";
import DeleteButton from "@/components/admin/button/DeleteButton";
import SubmitButton from "@/components/admin/SubmitButton";
import {
  adminFieldGroupClassName,
  adminFileInputClassName,
  adminFileLabelClassName,
  adminInputClassName,
  adminLabelClassName,
  adminTextareaClassName,
} from "@/components/admin/form/AdminFormShell";

export default function DivisionDetailManager({ division }) {
  const router = useRouter();
  const [preview, setPreview] = useState(division.fotoUrl || null);
  const [fileError, setFileError] = useState("");
  const [removePhoto, setRemovePhoto] = useState(false);

  useEffect(() => {
    if (!preview?.startsWith("blob:")) return undefined;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setFileError("Foto harus berformat JPG, PNG, atau WebP.");
      event.target.value = "";
      setPreview(division.fotoUrl || null);
      setRemovePhoto(false);
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFileError("Ukuran foto maksimal 2 MB.");
      event.target.value = "";
      setPreview(division.fotoUrl || null);
      setRemovePhoto(false);
      return;
    }

    setFileError("");
    setRemovePhoto(false);
    setPreview(URL.createObjectURL(file));
  }

  return (
    <div className="space-y-5">
      <Link
        href="/dashboard/pengurus/divisi"
        className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-blue-800 transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
      >
        Kembali ke master divisi
      </Link>

      <form
        action={updateDivisiAction}
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
      >
        <input type="hidden" name="id" value={division.id} />
        <div className="grid gap-5 sm:grid-cols-2">
          <div className={adminFieldGroupClassName}>
            <label htmlFor="division-name" className={adminLabelClassName}>
              Nama divisi
            </label>
            <input
              id="division-name"
              name="nama"
              required
              maxLength={120}
              defaultValue={division.nama}
              className={adminInputClassName}
            />
          </div>
          <div className={adminFieldGroupClassName}>
            <label htmlFor="division-order" className={adminLabelClassName}>
              Urutan tampil
            </label>
            <input
              id="division-order"
              name="urutan"
              type="number"
              min="0"
              step="1"
              required
              defaultValue={division.urutan}
              className={adminInputClassName}
            />
          </div>
          <div className={`${adminFieldGroupClassName} sm:col-span-2`}>
            <label
              htmlFor="division-description"
              className={adminLabelClassName}
            >
              Deskripsi (opsional)
            </label>
            <textarea
              id="division-description"
              name="deskripsi"
              rows={4}
              maxLength={500}
              defaultValue={division.deskripsi || ""}
              className={adminTextareaClassName}
            />
          </div>
          <div className={`${adminFieldGroupClassName} sm:col-span-2`}>
            <span className={adminLabelClassName}>Foto grup divisi</span>
            <input
              id="division-photo"
              name="fotoDivisi"
              type="file"
              accept="image/jpeg, image/png, image/webp"
              onChange={handlePhotoChange}
              className={adminFileInputClassName}
              aria-describedby={`division-photo-help${fileError ? " division-photo-error" : ""}`}
              aria-invalid={fileError ? true : undefined}
            />
            <label
              htmlFor="division-photo"
              className={adminFileLabelClassName}
            >
              {preview ? "Ubah foto grup" : "Pilih foto grup"}
            </label>
            <p id="division-photo-help" className="text-sm text-slate-600">
              JPG, PNG, atau WebP; ukuran maksimal 2 MB. Foto digunakan di
              semua periode.
            </p>
            {fileError && (
              <p
                id="division-photo-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {fileError}
              </p>
            )}
            {division.fotoUrl && (
              <label className="flex min-h-11 w-fit items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-800">
                <input
                  type="checkbox"
                  name="removeFoto"
                  checked={removePhoto}
                  onChange={(event) => setRemovePhoto(event.target.checked)}
                  className="size-4 accent-red-700"
                />
                Hapus foto divisi saat disimpan
              </label>
            )}
            {preview && !removePhoto && (
              <div className="relative mt-2 aspect-[16/9] w-full max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <Image
                  src={preview}
                  alt={`Pratinjau foto ${division.nama}`}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, 576px"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
          <p className="text-sm text-slate-600">
            Dipakai pada {division._count.kepengurusan} penempatan lintas
            periode.
          </p>
          <div className="flex items-center gap-2">
            <DeleteButton
              onDelete={async () => {
                await deleteDivisiAction(division.id);
                router.push("/dashboard/pengurus/divisi");
                router.refresh();
              }}
              title={`Hapus divisi ${division.nama}`}
              message={`Divisi ini digunakan pada ${division._count.kepengurusan} penempatan. Menghapusnya juga menghapus semua penempatan yang terkait di seluruh periode; data master anggota tetap ada.`}
              label={`Hapus divisi ${division.nama}`}
            />
            <SubmitButton
              disabled={Boolean(fileError)}
              label="Simpan perubahan"
            />
          </div>
        </div>
      </form>
    </div>
  );
}
