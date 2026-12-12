"use client";

import { useRouter } from "next/navigation";
import DeleteButton from "./DeleteButton";
import { deleteAnggotaAction } from "@/lib/actions/pengurus";

export default function DeleteAnggotaButton({ anggota }) {
  const router = useRouter();

  return (
    <DeleteButton
      onDelete={async () => {
        await deleteAnggotaAction(anggota.id);
        router.push("/dashboard/pengurus/anggota");
        router.refresh();
      }}
      title={`Hapus data ${anggota.nama}`}
      message={`Data master anggota dan seluruh ${anggota._count.kepengurusan} riwayat penugasannya akan dihapus. Tindakan ini tidak dapat dibatalkan.`}
      label={`Hapus data ${anggota.nama}`}
    />
  );
}
