"use client";

import DeleteButton from "./DeleteButton";
import { deleteNewsAction } from "@/lib/actions/news";
export default function DeleteNewsBtn({ id, label }) {
  return (
    <DeleteButton
      title={`Konfirmasi Hapus Berita`}
      message={`Apakah anda yakin menghapus berita ini`}
      label={label}
      onDelete={() => deleteNewsAction(id)}
    />
  );
}
