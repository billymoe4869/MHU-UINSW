"use client";

import { useState } from "react";
import {
  createKepengurusanAction,
  updateKepengurusanAction,
} from "@/lib/actions/pengurus";
import SubmitButton from "@/components/admin/SubmitButton";
import {
  adminFieldGroupClassName,
  adminFileInputClassName,
  adminFileLabelClassName,
  adminInputClassName,
  adminLabelClassName,
  adminTextareaClassName,
} from "./AdminFormShell";

const quickAddMemberValue = "__new_member__";

export default function PlacementForm({
  members,
  divisions,
  periods,
  periodId,
  initialAnggotaId = "",
  appointment = null,
  onCancel,
}) {
  const isEdit = Boolean(appointment);
  const [memberId, setMemberId] = useState(
    appointment?.anggotaId ||
      initialAnggotaId ||
      (members.length === 0 ? quickAddMemberValue : ""),
  );
  const [fileError, setFileError] = useState("");
  const selectedPeriod =
    periods.find((item) => item.id === (appointment?.periodeId || periodId)) ||
    null;
  const selectedMember = members.find((item) => item.id === memberId);

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setFileError("Foto harus berformat JPG, PNG, atau WebP.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFileError("Ukuran foto maksimal 2 MB.");
      event.target.value = "";
      return;
    }

    setFileError("");
  }

  return (
    <form
      action={isEdit ? updateKepengurusanAction : createKepengurusanAction}
      className="space-y-5"
    >
      {isEdit && <input type="hidden" name="id" value={appointment.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={`${adminFieldGroupClassName} sm:col-span-2`}>
          <label htmlFor="placement-period" className={adminLabelClassName}>
            Periode
          </label>
          {periodId || isEdit ? (
            <>
              <input
                type="hidden"
                name="periodeId"
                value={appointment?.periodeId || periodId}
              />
              <p
                id="placement-period"
                className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800"
              >
                {selectedPeriod?.nama || "Periode tidak ditemukan"}
              </p>
            </>
          ) : (
            <select
              id="placement-period"
              name="periodeId"
              required
              defaultValue=""
              className={adminInputClassName}
            >
              <option value="" disabled>
                Pilih periode
              </option>
              {periods.map((period) => (
                <option key={period.id} value={period.id}>
                  {period.nama}
                  {period.isAktif ? " — Aktif" : ""}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className={`${adminFieldGroupClassName} sm:col-span-2`}>
          <label htmlFor="placement-member" className={adminLabelClassName}>
            Anggota
          </label>
          <select
            id="placement-member"
            name="anggotaId"
            required
            value={memberId}
            onChange={(event) => {
              setMemberId(event.target.value);
              setFileError("");
            }}
            className={adminInputClassName}
          >
            {!isEdit && (
              <option value="" disabled>
                Pilih anggota dari master
              </option>
            )}
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.nama}
              </option>
            ))}
            {!isEdit && (
              <option value={quickAddMemberValue}>
                + Tambah anggota baru
              </option>
            )}
          </select>
          {isEdit && selectedMember && (
            <p className="text-sm text-slate-600">
              Ganti anggota hanya mengubah penempatan ini, tidak mengubah profil
              master.
            </p>
          )}
        </div>

        {memberId === quickAddMemberValue && (
          <>
            <div className={adminFieldGroupClassName}>
              <label htmlFor="quick-member-name" className={adminLabelClassName}>
                Nama anggota baru
              </label>
              <input
                id="quick-member-name"
                name="nama"
                required
                maxLength={160}
                className={adminInputClassName}
              />
            </div>
            <div className={adminFieldGroupClassName}>
              <label
                htmlFor="quick-member-photo"
                className={adminLabelClassName}
              >
                Foto anggota (opsional)
              </label>
              <input
                id="quick-member-photo"
                name="foto"
                type="file"
                accept="image/jpeg, image/png, image/webp"
                onChange={handlePhotoChange}
                className={adminFileInputClassName}
                aria-describedby={fileError ? "quick-member-photo-error" : undefined}
                aria-invalid={fileError ? true : undefined}
              />
              <label
                htmlFor="quick-member-photo"
                className={adminFileLabelClassName}
              >
                Pilih foto
              </label>
              <p className="text-sm text-slate-600">
                JPG, PNG, atau WebP; maksimal 2 MB.
              </p>
              {fileError && (
                <p
                  id="quick-member-photo-error"
                  role="alert"
                  className="text-sm font-medium text-red-700"
                >
                  {fileError}
                </p>
              )}
            </div>
            <div className={`${adminFieldGroupClassName} sm:col-span-2`}>
              <label
                htmlFor="quick-member-description"
                className={adminLabelClassName}
              >
                Biodata singkat (opsional)
              </label>
              <textarea
                id="quick-member-description"
                name="deskripsi"
                rows={3}
                maxLength={500}
                className={adminTextareaClassName}
              />
            </div>
          </>
        )}

        <div className={adminFieldGroupClassName}>
          <label htmlFor="placement-division" className={adminLabelClassName}>
            Kelompok kepengurusan
          </label>
          <select
            id="placement-division"
            name="divisiId"
            defaultValue={appointment?.divisiId || ""}
            className={adminInputClassName}
          >
            <option value="">Pengurus inti / BPH</option>
            {divisions.map((division) => (
              <option key={division.id} value={division.id}>
                Divisi — {division.nama}
              </option>
            ))}
          </select>
        </div>
        <div className={adminFieldGroupClassName}>
          <label htmlFor="placement-title" className={adminLabelClassName}>
            Jabatan
          </label>
          <input
            id="placement-title"
            name="jabatan"
            required
            maxLength={120}
            defaultValue={appointment?.jabatan || ""}
            placeholder="Contoh: Ketua, Sekretaris, Koordinator"
            className={adminInputClassName}
          />
        </div>
        <div className={adminFieldGroupClassName}>
          <label htmlFor="placement-order" className={adminLabelClassName}>
            Urutan tampil
          </label>
          <input
            id="placement-order"
            name="urutan"
            type="number"
            min="0"
            step="1"
            required
            defaultValue={appointment?.urutan ?? 0}
            className={adminInputClassName}
          />
          <p className="text-sm text-slate-600">
            Angka lebih kecil ditampilkan lebih dahulu.
          </p>
        </div>
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-200 pt-5">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Batal
          </button>
        )}
        <SubmitButton
          disabled={Boolean(fileError)}
          label={isEdit ? "Simpan penempatan" : "Tambahkan ke periode"}
        />
      </div>
    </form>
  );
}
