"use client";

import { useEffect, useRef, useState } from "react";
import PlacementForm from "@/components/admin/form/PlacementForm";

export default function PlacementDialog({
  members,
  divisions,
  periods,
  periodId,
}) {
  const dialogRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        disabled={!periodId}
        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--cta-gold)] px-4 py-2 text-sm font-semibold text-[var(--brand-blue-deep)] transition hover:-translate-y-0.5 hover:bg-[var(--cta-gold-active)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Tambah penempatan
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="placement-dialog-title"
        onClose={() => setIsOpen(false)}
        onCancel={(event) => {
          event.preventDefault();
          setIsOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setIsOpen(false);
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/55"
      >
        <div className="p-5 sm:p-7">
          <header className="mb-5">
            <p className="text-sm font-semibold text-blue-800">
              {periods.find((period) => period.id === periodId)?.nama}
            </p>
            <h2
              id="placement-dialog-title"
              className="mt-1 text-2xl font-bold tracking-tight text-slate-950"
            >
              Tambah penempatan
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Pilih anggota master atau buat profil baru. Penempatan ini hanya
              berlaku untuk periode terpilih.
            </p>
          </header>
          <PlacementForm
            members={members}
            divisions={divisions}
            periods={periods}
            periodId={periodId}
            onCancel={() => setIsOpen(false)}
          />
        </div>
      </dialog>
    </>
  );
}
