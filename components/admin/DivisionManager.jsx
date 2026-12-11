"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  createDivisiAction,
  deleteDivisiAction,
  saveDivisiPeriodeAction,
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
  const inputPrefix = division?.id || "baru";

  return (
    <form
      action={isEdit ? updateDivisiAction : createDivisiAction}
      className="grid gap-4 rounded-xl border border-[var(--admin-pengurus-divisions-soft)] bg-[var(--admin-pengurus-paper)] p-4 md:grid-cols-[minmax(0,1fr)_7rem_auto] md:items-end"
    >
      {isEdit && <input type="hidden" name="id" value={division.id} />}
      <div className={adminFieldGroupClassName}>
        <label
          htmlFor={`divisi-nama-${inputPrefix}`}
          className={adminLabelClassName}
        >
          Nama master divisi
        </label>
        <input
          id={`divisi-nama-${inputPrefix}`}
          name="nama"
          type="text"
          required
          maxLength={120}
          defaultValue={division?.nama || ""}
          className={adminInputClassName}
        />
      </div>
      <div className={adminFieldGroupClassName}>
        <label
          htmlFor={`divisi-urutan-${inputPrefix}`}
          className={adminLabelClassName}
        >
          Urutan awal
        </label>
        <input
          id={`divisi-urutan-${inputPrefix}`}
          name="urutan"
          type="number"
          min="0"
          step="1"
          required
          defaultValue={division?.urutan ?? 0}
          className={adminInputClassName}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2 md:justify-end">
        <SubmitButton
          label={isEdit ? "Simpan nama divisi" : "Tambah master divisi"}
        />
        {division && division._count?.periodeDivisi === 0 && (
          <DeleteButton
            onDelete={() => deleteDivisiAction(division.id)}
            title={`Hapus master divisi ${division.nama}`}
            message="Master divisi hanya dapat dihapus jika belum digunakan oleh arsip periode."
            label={`Hapus master divisi ${division.nama}`}
          />
        )}
        {division && division._count?.periodeDivisi > 0 && (
          <span className="px-2 text-xs text-slate-500">
            Digunakan {division._count.periodeDivisi} arsip
          </span>
        )}
      </div>
    </form>
  );
}

function PeriodDivisionForm({ division, period, snapshot }) {
  const [preview, setPreview] = useState(snapshot?.fotoUrl || null);
  const [fileError, setFileError] = useState("");
  const inputPrefix = `${period.id}-${division.id}`;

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
      setPreview(snapshot?.fotoUrl || null);
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFileError("Ukuran foto maksimal 2 MB.");
      event.target.value = "";
      setPreview(snapshot?.fotoUrl || null);
      return;
    }

    setFileError("");
    setPreview(URL.createObjectURL(file));
  }

  return (
    <form
      action={saveDivisiPeriodeAction}
      className="grid gap-4 rounded-xl border border-[var(--admin-pengurus-divisions-soft)] bg-[var(--admin-pengurus-paper)] p-4 lg:grid-cols-2"
    >
      <input type="hidden" name="periodeId" value={period.id} />
      <input type="hidden" name="divisiId" value={division.id} />
      <div className="lg:col-span-2">
        <h3 className="font-semibold text-slate-900">{division.nama}</h3>
        <p className="mt-1 text-sm text-slate-600">
          Pengaturan foto dan detail khusus periode {period.nama}.
        </p>
      </div>

      <div className={adminFieldGroupClassName}>
        <label
          htmlFor={`periode-divisi-nama-${inputPrefix}`}
          className={adminLabelClassName}
        >
          Nama divisi pada periode ini
        </label>
        <input
          id={`periode-divisi-nama-${inputPrefix}`}
          name="nama"
          required
          maxLength={120}
          defaultValue={snapshot?.nama || division.nama}
          className={adminInputClassName}
        />
      </div>
      <div className={adminFieldGroupClassName}>
        <label
          htmlFor={`periode-divisi-urutan-${inputPrefix}`}
          className={adminLabelClassName}
        >
          Urutan pada periode ini
        </label>
        <input
          id={`periode-divisi-urutan-${inputPrefix}`}
          name="urutan"
          type="number"
          min="0"
          step="1"
          required
          defaultValue={snapshot?.urutan ?? division.urutan}
          className={adminInputClassName}
        />
      </div>
      <div className={`${adminFieldGroupClassName} lg:col-span-2`}>
        <span className={adminLabelClassName}>Thumbnail grup divisi</span>
        <input
          type="file"
          id={`periode-divisi-foto-${inputPrefix}`}
          name="fotoDivisi"
          className={adminFileInputClassName}
          onChange={handleFileChange}
          accept="image/jpeg, image/png, image/webp"
          aria-describedby={`periode-divisi-foto-help-${inputPrefix}${fileError ? ` periode-divisi-foto-error-${inputPrefix}` : ""}`}
          aria-invalid={fileError ? true : undefined}
        />
        <label
          htmlFor={`periode-divisi-foto-${inputPrefix}`}
          className={adminFileLabelClassName}
        >
          {preview ? "Pilih thumbnail lain" : "Pilih thumbnail grup"}
        </label>
        <p
          id={`periode-divisi-foto-help-${inputPrefix}`}
          className="text-sm text-slate-600"
        >
          JPG, PNG, atau WebP; maksimal 2 MB. Foto tersimpan untuk periode ini
          saja.
        </p>
        {fileError && (
          <p
            id={`periode-divisi-foto-error-${inputPrefix}`}
            role="alert"
            className="text-sm font-medium text-red-700"
          >
            {fileError}
          </p>
        )}
        {preview && (
          <div className="relative mt-2 aspect-[16/9] w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <Image
              src={preview}
              alt={`Pratinjau thumbnail ${snapshot?.nama || division.nama} periode ${period.nama}`}
              fill
              sizes="(max-width: 640px) 100vw, 384px"
              className="object-cover"
            />
          </div>
        )}
      </div>
      <div className={`${adminFieldGroupClassName} lg:col-span-2`}>
        <label
          htmlFor={`periode-divisi-deskripsi-${inputPrefix}`}
          className={adminLabelClassName}
        >
          Keterangan divisi pada periode ini
        </label>
        <textarea
          id={`periode-divisi-deskripsi-${inputPrefix}`}
          name="deskripsi"
          rows={3}
          maxLength={500}
          defaultValue={snapshot?.deskripsi || ""}
          className={adminTextareaClassName}
        />
      </div>
      <div className="flex justify-end lg:col-span-2">
        <SubmitButton
          disabled={Boolean(fileError)}
          label={snapshot ? "Simpan pengaturan periode" : "Simpan thumbnail periode"}
        />
      </div>
    </form>
  );
}

export default function DivisionManager({
  divisions,
  periods,
  period,
  periodDivisions,
}) {
  const snapshotsByDivision = new Map(
    periodDivisions.map((snapshot) => [snapshot.divisiId, snapshot]),
  );

  return (
    <section
      aria-labelledby="division-management-title"
      className="space-y-5 rounded-2xl border border-[var(--admin-pengurus-people-soft)] bg-[var(--admin-pengurus-people-soft)] p-4 sm:p-6"
    >
      <header>
        <p className="text-sm font-semibold text-blue-800">
          Pengelolaan organisasi
        </p>
        <h2
          id="division-management-title"
          className="mt-1 text-xl font-semibold tracking-tight text-[var(--admin-pengurus-people)]"
        >
          Master Divisi
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Master menyimpan identitas umum divisi. Thumbnail, nama tampilan, dan
          keterangan dikelola terpisah untuk setiap periode.
        </p>
      </header>

      <DivisionForm />

      {divisions.length > 0 ? (
        <ul className="space-y-3" aria-label="Daftar master divisi">
          {divisions.map((division) => (
            <li key={division.id}>
              <DivisionForm division={division} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-slate-600">
          Master divisi akan dibuat otomatis saat anggota pertama ditambahkan,
          atau dapat dibuat di sini.
        </p>
      )}

      <section
        aria-labelledby="period-division-title"
        className="space-y-4 border-t border-[var(--admin-pengurus-people)]/20 pt-5"
      >
        <header>
          <h3
            id="period-division-title"
            className="text-lg font-semibold text-slate-950"
          >
            Thumbnail dan detail per periode
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Setiap periode mempunyai foto grup sendiri. Mengganti foto di satu
            periode tidak mengubah foto arsip periode lain.
          </p>
        </header>

        <nav className="flex flex-wrap gap-2" aria-label="Pilih periode divisi">
          {periods.map((item) => (
            <Link
              key={item.id}
              href={`/dashboard/pengurus/divisi?periode=${item.id}`}
              aria-current={item.id === period?.id ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold transition ${
                item.id === period?.id
                  ? "border-[var(--cta-gold-active)] bg-[var(--cta-gold)] text-[var(--brand-blue-deep)]"
                  : "border-amber-200 bg-[var(--admin-pengurus-paper)] text-slate-700 hover:border-amber-400 hover:bg-amber-50"
              }`}
            >
              {item.nama}
              {item.isActive ? " · Aktif" : ""}
            </Link>
          ))}
        </nav>

        {period ? (
          divisions.length > 0 ? (
            <div className="space-y-3">
              {divisions.map((division) => (
                <PeriodDivisionForm
                  key={`${period.id}-${division.id}`}
                  division={division}
                  period={period}
                  snapshot={snapshotsByDivision.get(division.id) || null}
                />
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-slate-600">
              Tambahkan master divisi terlebih dahulu.
            </p>
          )
        ) : (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-center text-sm text-slate-600">
            Tambahkan periode kepengurusan terlebih dahulu.
          </p>
        )}
      </section>
    </section>
  );
}
