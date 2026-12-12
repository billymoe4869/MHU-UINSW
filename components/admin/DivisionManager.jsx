"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  createDivisiAction,
  deleteDivisiAction,
  updateDivisiAction,
} from "@/lib/actions/pengurus";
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

function DivisionForm({ division = null }) {
  const isEdit = Boolean(division);
  const id = division?.id || "new";
  const [preview, setPreview] = useState(division?.fotoUrl || null);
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
      setPreview(division?.fotoUrl || null);
      setRemovePhoto(false);
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFileError("Ukuran foto maksimal 2 MB.");
      event.target.value = "";
      setPreview(division?.fotoUrl || null);
      setRemovePhoto(false);
      return;
    }

    setFileError("");
    setRemovePhoto(false);
    setPreview(URL.createObjectURL(file));
  }

  return (
    <form
      action={isEdit ? updateDivisiAction : createDivisiAction}
      className="grid gap-4 rounded-xl border border-[var(--admin-pengurus-divisions-soft)] bg-[var(--admin-pengurus-paper)] p-4 md:grid-cols-2"
    >
      {isEdit && <input type="hidden" name="id" value={division.id} />}
      <div className={adminFieldGroupClassName}>
        <label htmlFor={`divisi-nama-${id}`} className={adminLabelClassName}>
          Nama divisi
        </label>
        <input
          id={`divisi-nama-${id}`}
          name="nama"
          required
          maxLength={120}
          defaultValue={division?.nama || ""}
          className={adminInputClassName}
        />
      </div>
      <div className={adminFieldGroupClassName}>
        <label htmlFor={`divisi-urutan-${id}`} className={adminLabelClassName}>
          Urutan tampil
        </label>
        <input
          id={`divisi-urutan-${id}`}
          name="urutan"
          type="number"
          min="0"
          step="1"
          required
          defaultValue={division?.urutan ?? 0}
          className={adminInputClassName}
        />
      </div>
      <div className={`${adminFieldGroupClassName} md:col-span-2`}>
        <label
          htmlFor={`divisi-deskripsi-${id}`}
          className={adminLabelClassName}
        >
          Deskripsi divisi (opsional)
        </label>
        <textarea
          id={`divisi-deskripsi-${id}`}
          name="deskripsi"
          rows={3}
          maxLength={500}
          defaultValue={division?.deskripsi || ""}
          className={adminTextareaClassName}
        />
      </div>
      <div className={`${adminFieldGroupClassName} md:col-span-2`}>
        <span className={adminLabelClassName}>Foto grup divisi (opsional)</span>
        <input
          type="file"
          id={`divisi-foto-${id}`}
          name="fotoDivisi"
          className={adminFileInputClassName}
          onChange={handleFileChange}
          accept="image/jpeg, image/png, image/webp"
          aria-describedby={`divisi-foto-help-${id}${fileError ? ` divisi-foto-error-${id}` : ""}`}
          aria-invalid={fileError ? true : undefined}
        />
        <label
          htmlFor={`divisi-foto-${id}`}
          className={adminFileLabelClassName}
        >
          {preview ? "Ubah foto grup" : "Pilih foto grup"}
        </label>
        <p id={`divisi-foto-help-${id}`} className="text-sm text-slate-600">
          JPG, PNG, atau WebP; ukuran maksimal 2 MB.
        </p>
        {fileError && (
          <p
            id={`divisi-foto-error-${id}`}
            role="alert"
            className="text-sm font-medium text-red-700"
          >
            {fileError}
          </p>
        )}
        {division?.fotoUrl && (
          <label className="mt-2 flex min-h-11 w-fit items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-800">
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
          <div className="relative mt-2 aspect-[16/9] w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <Image
              src={preview}
              alt={`Pratinjau foto ${division?.nama || "divisi"}`}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, 384px"
              className="object-cover"
            />
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 md:col-span-2">
        <p className="text-sm text-slate-600">
          {division
            ? `${division._count.kepengurusan} penempatan pada seluruh periode`
            : "Divisi master dapat dipakai pada beberapa periode."}
        </p>
        <div className="flex items-center gap-2">
          <SubmitButton
            disabled={Boolean(fileError)}
            label={isEdit ? "Simpan divisi" : "Tambah divisi"}
          />
          {division && (
            <DeleteButton
              onDelete={() => deleteDivisiAction(division.id)}
              title={`Hapus divisi ${division.nama}`}
              message={`Divisi ini digunakan pada ${division._count.kepengurusan} penempatan. Menghapus divisi juga menghapus semua penempatan yang terkait dari seluruh periode, tetapi data master anggota tetap ada.`}
              label={`Hapus divisi ${division.nama}`}
            />
          )}
        </div>
      </div>
    </form>
  );
}

export default function DivisionManager({ divisions }) {
  return (
    <section
      aria-labelledby="division-management-title"
      className="space-y-5 rounded-2xl border border-[var(--admin-pengurus-divisions-soft)] bg-[var(--admin-pengurus-divisions-soft)] p-4 sm:p-6"
    >
      <header>
        <p className="text-sm font-semibold text-blue-800">
          Data master kepengurusan
        </p>
        <h2
          id="division-management-title"
          className="mt-1 text-xl font-semibold tracking-tight text-slate-950"
        >
          Master divisi
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Nama, urutan, deskripsi, dan foto divisi digunakan pada semua periode
          yang menempatkan anggota di divisi tersebut.
        </p>
      </header>

      <DivisionForm />

      {divisions.length > 0 ? (
        <div className="space-y-3">
          {divisions.map((division) => (
            <Link
              key={division.id}
              href={`/dashboard/pengurus/divisi/${division.id}`}
              className="flex min-h-24 items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
            >
              <span className="min-w-0">
                <span className="block truncate font-semibold text-slate-950">
                  {division.nama}
                </span>
                <span className="mt-1 block text-sm text-slate-600">
                  Urutan {division.urutan} · {division._count.kepengurusan}{" "}
                  penempatan lintas periode
                </span>
              </span>
              <span className="shrink-0 text-sm font-semibold text-blue-800">
                Detail & edit →
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-slate-600">
          Belum ada divisi master.
        </p>
      )}
    </section>
  );
}
