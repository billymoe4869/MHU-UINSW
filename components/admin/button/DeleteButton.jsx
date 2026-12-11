"use client";

import { MdDelete } from "react-icons/md";
import ConfirmModal from "../ConfirmModal";
import { useState } from "react";
import { notifyAdmin } from "../AdminNotificationHost";

export default function DeleteButton({
  onDelete,
  message,
  title,
  label = "Hapus data",
}) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setPending(true);
    setError("");

    try {
      await onDelete();
      setOpen(false);
      notifyAdmin({
        variant: "success",
        title: "Data berhasil dihapus",
        message: "Perubahan sudah diterapkan pada daftar.",
      });
    } catch (deleteError) {
      console.error("Gagal menghapus data dashboard.", deleteError);
      setError("Data gagal dihapus. Silakan coba lagi.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setError("");
          setOpen(true);
        }}
        aria-label={label}
        title={label}
        className="flex size-11 items-center justify-center rounded-lg text-red-700 transition-colors duration-200 hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
      >
        <MdDelete className="size-5" aria-hidden="true" />
      </button>
      <ConfirmModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={handleDelete}
        title={title}
        message={message}
        pending={pending}
        error={error}
      />
    </>
  );
}
