"use client";

import { useRouter } from "next/navigation";
import DeleteButton from "./DeleteButton";
import { deleteKepengurusanAction } from "@/lib/actions/pengurus";

export default function DeleteKepengurusanButton({ appointment }) {
  const router = useRouter();

  return (
    <DeleteButton
      onDelete={async () => {
        await deleteKepengurusanAction(appointment.id);
        router.refresh();
      }}
      title={`Hapus penempatan ${appointment.jabatan}`}
      message={`Penempatan ${appointment.anggota.nama} sebagai ${appointment.jabatan} pada periode ${appointment.periode.nama} akan dihapus. Profil anggota dan riwayat lain tidak berubah.`}
      label={`Hapus penempatan ${appointment.anggota.nama} — ${appointment.jabatan}`}
    />
  );
}
