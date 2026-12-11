"use client";

import DeleteButton from "./DeleteButton";
import { deleteAnnouncementActions } from "@/lib/actions/announcement";

export default function DeleteAnnounBtn({ id, label }) {
  return (
    <DeleteButton
      onDelete={() => deleteAnnouncementActions(id)}
      title="Konfirmasi hapus pengumuman"
      message="Apakah Anda yakin ingin menghapus pengumuman ini?"
      label={label}
    />
  );
}
