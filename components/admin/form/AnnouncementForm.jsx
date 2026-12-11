"use client";

import AdminFormShell, {
  adminFieldGroupClassName,
  adminInputClassName,
  adminLabelClassName,
  adminTextareaClassName,
} from "./AdminFormShell";
import {
  createAnnouncementActions,
  updateAnnouncementActions,
} from "@/lib/actions/announcement";
import SubmitButton from "../SubmitButton";

export default function AnnouncementForm({ Announ = null }) {
  const isEdit = !!Announ;

  return (
    <AdminFormShell
      title={isEdit ? "Edit pengumuman" : "Tambah pengumuman"}
      description="Lengkapi informasi dan status publikasi pengumuman."
      backHref="/dashboard/pengumuman"
      backLabel="Kembali ke daftar pengumuman"
    >
      <form
        action={
          isEdit ? updateAnnouncementActions : createAnnouncementActions
        }
        className="space-y-6"
      >
        {isEdit && <input type="hidden" name="id" value={Announ.id} />}

        <div className="grid gap-5 md:grid-cols-2">
          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <label htmlFor="title" className={adminLabelClassName}>
              Judul pengumuman
            </label>
            <input
              id="title"
              name="title"
              type="text"
              defaultValue={Announ?.title || ""}
              required
              className={adminInputClassName}
            />
          </div>

          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <label htmlFor="content" className={adminLabelClassName}>
              Isi pengumuman
            </label>
            <textarea
              id="content"
              name="content"
              rows={8}
              defaultValue={Announ?.content || ""}
              required
              className={`${adminTextareaClassName} min-h-48`}
            />
          </div>

          <div className={adminFieldGroupClassName}>
            <label htmlFor="status" className={adminLabelClassName}>
              Status publikasi
            </label>
            <select
              id="status"
              name="status"
              defaultValue={Announ?.status || "DRAFT"}
              className={adminInputClassName}
            >
              <option value="DRAFT">Draf</option>
              <option value="PUBLISHED">Terbit</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-200 pt-5">
          <SubmitButton
            label={isEdit ? "Simpan perubahan" : "Simpan pengumuman"}
          />
        </div>
      </form>
    </AdminFormShell>
  );
}
