"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  createPengurusAction,
  updatePengurusAction,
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

const tiers = [
  { value: 1, label: "Pimpinan utama" },
  { value: 2, label: "Pengurus inti" },
  { value: 3, label: "Divisi atau anggota" },
];

export default function PengurusForm({
  pengurus = null,
  divisions = [],
  periods = [],
  defaultPeriodId = "",
}) {
  const isEdit = Boolean(pengurus);
  const [preview, setPreview] = useState(pengurus?.fotoUrl || null);
  const [fileError, setFileError] = useState("");
  const [tier, setTier] = useState(pengurus?.tingkat ?? 3);
  const selectedPeriod = periods.find(
    (period) => period.id === defaultPeriodId,
  );

  useEffect(() => {
    if (!preview?.startsWith("blob:")) return undefined;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      setFileError("Foto harus berformat JPG, PNG, atau WebP.");
      event.target.value = "";
      setPreview(pengurus?.fotoUrl || null);
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFileError("Ukuran foto maksimal 2 MB.");
      event.target.value = "";
      setPreview(pengurus?.fotoUrl || null);
      return;
    }

    setFileError("");
    setPreview(URL.createObjectURL(file));
  }

  return (
    <AdminFormShell
      title={isEdit ? "Edit data pengurus" : "Tambah pengurus"}
      eyebrow="Pengelolaan organisasi"
      description={
        selectedPeriod
          ? `Atur data anggota untuk periode ${selectedPeriod.nama}.`
          : "Atur identitas, posisi dalam struktur, dan foto pengurus."
      }
      backHref={
        defaultPeriodId
          ? `/dashboard/pengurus/anggota?periode=${defaultPeriodId}`
          : "/dashboard/pengurus/anggota"
      }
      backLabel="Kembali ke daftar anggota"
      className="pengurus-admin rounded-3xl bg-[var(--admin-pengurus-canvas)] p-4 sm:p-6"
    >
      <form
        action={isEdit ? updatePengurusAction : createPengurusAction}
        className="space-y-6"
      >
        {isEdit && <input type="hidden" name="id" value={pengurus.id} />}

        <div className="grid gap-5 md:grid-cols-2">
          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <label htmlFor="periodeId" className={adminLabelClassName}>
              Periode kepengurusan
            </label>
            {isEdit ? (
              <>
                <input
                  type="hidden"
                  name="periodeId"
                  value={defaultPeriodId}
                />
                <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-800">
                  {selectedPeriod?.nama || "Periode tidak ditemukan"}
                </p>
              </>
            ) : (
              <select
                id="periodeId"
                name="periodeId"
                required
                defaultValue={defaultPeriodId}
                className={adminInputClassName}
              >
                {periods.length === 0 && (
                  <option value="">Belum ada periode</option>
                )}
                {periods.map((period) => (
                  <option key={period.id} value={period.id}>
                    {period.nama}
                    {period.isActive ? " — Aktif" : ""}
                  </option>
                ))}
              </select>
            )}
            {periods.length === 0 && (
              <p className="text-sm leading-5 text-red-700">
                Tambahkan periode terlebih dahulu pada menu Periode.
              </p>
            )}
          </div>

          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <label htmlFor="nama" className={adminLabelClassName}>
              Nama lengkap
            </label>
            <input
              id="nama"
              name="nama"
              type="text"
              required
              maxLength={160}
              defaultValue={pengurus?.nama || ""}
              className={adminInputClassName}
            />
          </div>

          <div className={adminFieldGroupClassName}>
            <label htmlFor="jabatan" className={adminLabelClassName}>
              Jabatan kepengurusan
            </label>
            <input
              id="jabatan"
              name="jabatan"
              type="text"
              required
              maxLength={160}
              defaultValue={pengurus?.jabatan || ""}
              className={adminInputClassName}
            />
          </div>

          <div className={adminFieldGroupClassName}>
            <label htmlFor="divisi" className={adminLabelClassName}>
              Divisi
            </label>
            <input
              id="divisi"
              name="divisi"
              type="text"
              list="pengurus-divisi-options"
              required={tier === 3}
              maxLength={120}
              defaultValue={pengurus?.divisi || ""}
              className={adminInputClassName}
            />
            <datalist id="pengurus-divisi-options">
              {divisions.map((division) => (
                <option key={division.id} value={division.nama} />
              ))}
            </datalist>
            <p className="text-sm leading-5 text-slate-600">
              Pilih divisi terdaftar atau ketik nama baru untuk membuatnya.
            </p>
          </div>

          <div className={adminFieldGroupClassName}>
            <label htmlFor="tingkat" className={adminLabelClassName}>
              Tingkat hierarki
            </label>
            <select
              id="tingkat"
              name="tingkat"
              value={tier}
              onChange={(event) => setTier(Number(event.target.value))}
              className={adminInputClassName}
            >
              {tiers.map((tier) => (
                <option key={tier.value} value={tier.value}>
                  {tier.label}
                </option>
              ))}
            </select>
          </div>

          <div className={adminFieldGroupClassName}>
            <label htmlFor="urutan" className={adminLabelClassName}>
              Nomor urut tampil
            </label>
            <input
              id="urutan"
              name="urutan"
              type="number"
              min="0"
              step="1"
              required
              defaultValue={pengurus?.urutan ?? 0}
              className={adminInputClassName}
            />
            <p className="text-sm leading-5 text-slate-600">
              Angka yang lebih kecil ditampilkan lebih dahulu dalam tingkat
              yang sama.
            </p>
          </div>

          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <label htmlFor="deskripsi" className={adminLabelClassName}>
              Keterangan singkat (opsional)
            </label>
            <textarea
              id="deskripsi"
              name="deskripsi"
              rows={3}
              maxLength={500}
              defaultValue={pengurus?.deskripsi || ""}
              className={adminTextareaClassName}
            />
          </div>

          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <span className={adminLabelClassName}>Foto pengurus</span>
            <input
              type="file"
              id="foto"
              name="foto"
              className={adminFileInputClassName}
              onChange={handleFileChange}
              accept="image/jpeg, image/png, image/webp"
              aria-describedby={`pengurus-photo-help${fileError ? " pengurus-photo-error" : ""}`}
              aria-invalid={fileError ? true : undefined}
            />
            <label htmlFor="foto" className={adminFileLabelClassName}>
              {preview ? "Pilih foto lain" : "Pilih foto"}
            </label>
            <p id="pengurus-photo-help" className="text-sm text-slate-600">
              JPG, PNG, atau WebP. Ukuran maksimal 2 MB.
            </p>
            {fileError && (
              <p
                id="pengurus-photo-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {fileError}
              </p>
            )}
            {preview && (
              <div className="relative mt-2 aspect-[4/5] w-48 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                <Image
                  src={preview}
                  alt="Pratinjau foto pengurus"
                  fill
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
            label={isEdit ? "Simpan perubahan" : "Simpan pengurus"}
          />
        </div>
      </form>
    </AdminFormShell>
  );
}
