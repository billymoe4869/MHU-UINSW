"use client";

import DeleteButton from "./DeleteButton";
import { deleteProductAction } from "@/lib/actions/product";

export default function DeleteProductBtn({ id, label }) {
  return (
    <DeleteButton
      onDelete={() => deleteProductAction(id)}
      title="Konfirmasi hapus produk"
      message="Apakah Anda yakin ingin menghapus produk ini?"
      label={label}
    />
  );
}
