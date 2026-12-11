"use client";

import DeleteButton from "./DeleteButton";
import { deleteEventActions } from "@/lib/actions/event";

export default function DeleteEventBtn({ id, label }) {
  return (
    <DeleteButton
      onDelete={() => deleteEventActions(id)}
      title="Konfirmasi hapus kegiatan"
      message="Apakah Anda yakin ingin menghapus kegiatan ini?"
      label={label}
    />
  );
}
