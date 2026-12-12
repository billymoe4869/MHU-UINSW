"use client";

import AdminFormShell, {
  adminFieldGroupClassName,
  adminFileInputClassName,
  adminFileLabelClassName,
  adminInputClassName,
  adminLabelClassName,
  adminTextareaClassName,
} from "./AdminFormShell";
import Image from "next/image";
import {
  createProductAction,
  updateProductAction,
} from "@/lib/actions/product";
import { useState } from "react";
import SubmitButton from "../SubmitButton";

export default function ProductForm({ product = null }) {
  const isEdit = !!product;
  const [name, setName] = useState(product?.name || "");
  const [slug, setSlug] = useState(product?.slug || "");
  const [preview, setPreview] = useState(product?.imageUrl || null);
  const [fileError, setFileError] = useState("");

  const handleNameChange = (e) => {
    setName(e.target.value);
    setSlug(
      e.target.value
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, ""),
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
    if (!allowedTypes.includes(file.type)) {
      setFileError("Format file tidak didukung. Gunakan JPG, PNG, atau WebP.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setFileError("Ukuran file maksimal 2 MB.");
      e.target.value = "";
      setPreview(product?.imageUrl || null);
      return;
    }

    setFileError("");
    setPreview(URL.createObjectURL(file));
  };

  return (
    <AdminFormShell
      title={isEdit ? "Edit produk" : "Tambah produk"}
      description="Lengkapi nama, harga, deskripsi, dan status produk."
      backHref="/dashboard/produk"
      backLabel="Kembali ke daftar produk"
    >
      <form
        action={isEdit ? updateProductAction : createProductAction}
        className="space-y-6"
      >
        {isEdit && <input type="hidden" name="id" value={product.id} />}

        <div className="grid gap-5 md:grid-cols-2">
          <div className={adminFieldGroupClassName}>
            <label htmlFor="name" className={adminLabelClassName}>
              Nama produk
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={name}
              onChange={handleNameChange}
              required
              className={adminInputClassName}
            />
          </div>

          <div className={adminFieldGroupClassName}>
            <label htmlFor="slug" className={adminLabelClassName}>
              Slug
            </label>
            <input
              id="slug"
              name="slug"
              type="text"
              value={slug}
              readOnly
              aria-describedby="product-slug-help"
              className={`${adminInputClassName} bg-slate-50 text-slate-600`}
            />
            <p id="product-slug-help" className="text-sm text-slate-600">
              Slug dibuat otomatis dari nama produk.
            </p>
          </div>

          <div className={adminFieldGroupClassName}>
            <label htmlFor="price" className={adminLabelClassName}>
              Harga (rupiah)
            </label>
            <input
              id="price"
              name="price"
              type="number"
              min="0"
              step="1000"
              defaultValue={product?.price || ""}
              placeholder="Contoh: 50000"
              className={adminInputClassName}
            />
          </div>

          <div className={adminFieldGroupClassName}>
            <label htmlFor="status" className={adminLabelClassName}>
              Status publikasi
            </label>
            <select
              id="status"
              name="status"
              defaultValue={product?.status || "DRAFT"}
              className={adminInputClassName}
            >
              <option value="DRAFT">Draf</option>
              <option value="PUBLISHED">Terbit</option>
            </select>
          </div>

          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <label htmlFor="description" className={adminLabelClassName}>
              Deskripsi produk
            </label>
            <textarea
              id="description"
              name="description"
              rows={8}
              defaultValue={product?.description || ""}
              required
              className={`${adminTextareaClassName} min-h-48`}
            />
          </div>

          <div className={`${adminFieldGroupClassName} md:col-span-2`}>
            <span className={adminLabelClassName}>Gambar produk</span>
            <input
              type="file"
              id="image"
              name="image"
              className={adminFileInputClassName}
              onChange={handleFileChange}
              accept="image/jpeg, image/png, image/webp, image/jpg"
              aria-describedby={`product-image-help${fileError ? " product-image-error" : ""}`}
              aria-invalid={fileError ? true : undefined}
            />
            <label htmlFor="image" className={adminFileLabelClassName}>
              {preview ? "Pilih gambar lain" : "Pilih gambar"}
            </label>
            <p id="product-image-help" className="text-sm text-slate-600">
              Format JPG, PNG, atau WebP.
            </p>
            {fileError && (
              <p
                id="product-image-error"
                role="alert"
                className="text-sm font-medium text-red-700"
              >
                {fileError}
              </p>
            )}
            {preview && (
              <Image
                src={preview}
                alt="Pratinjau gambar produk"
                width={480}
                height={320}
                className="mt-2 aspect-[3/2] w-full max-w-sm rounded-xl border border-slate-200 object-cover"
              />
            )}
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-200 pt-5">
          <SubmitButton
            disabled={!!fileError}
            label={isEdit ? "Simpan perubahan" : "Simpan produk"}
          />
        </div>
      </form>
    </AdminFormShell>
  );
}
