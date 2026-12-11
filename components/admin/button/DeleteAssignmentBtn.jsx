"use client";

import DeleteButton from "./DeleteButton";
import { deletePenugasanAction } from "@/lib/actions/pengurus";

export default function DeleteAssignmentBtn({ id, name, periodName }) {
  return (
    <DeleteButton
      onDelete={() => deletePenugasanAction(id)}
      title={`Hapus ${name} dari periode ${periodName}`}
      message="Pengurus akan dihapus dari periode ini saja. Jika masih menjabat di periode lain, data dan arsipnya tetap dipertahankan."
      label={`Hapus penugasan ${name} pada ${periodName}`}
    />
  );
}
