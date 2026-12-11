"use client";

import DeleteButton from "./DeleteButton";
import { deletePengurusAction } from "@/lib/actions/pengurus";

export default function DeletePengurusBtn({ id, label, name }) {
  return (
    <DeleteButton
      onDelete={() => deletePengurusAction(id)}
      title={`Hapus ${name}`}
      message="Data kepengurusan dan foto yang tersimpan akan dihapus."
      label={label}
    />
  );
}
