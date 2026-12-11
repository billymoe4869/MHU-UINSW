"use client";

import { useEffect, useId, useRef } from "react";
import { MdDeleteOutline } from "react-icons/md";
import AdminFeedback from "./AdminFeedback";

export default function ConfirmModal({
  title,
  message,
  isOpen,
  onClose,
  onConfirm,
  pending = false,
  error = "",
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const messageId = useId();
  const errorId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-busy={pending}
      aria-labelledby={titleId}
      aria-describedby={error ? `${messageId} ${errorId}` : messageId}
      onClose={onClose}
      onCancel={(event) => {
        if (pending) {
          event.preventDefault();
          return;
        }
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && !pending) onClose();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/55 backdrop:backdrop-blur-sm"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-700 ring-1 ring-inset ring-red-100">
            <MdDeleteOutline aria-hidden="true" className="size-6" />
          </span>
          <div className="min-w-0 pt-0.5">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-red-700">
              Tindakan tidak dapat dibatalkan
            </p>
            <h2 id={titleId} className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
              {title}
            </h2>
            <p id={messageId} className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
              {message}
            </p>
          </div>
        </div>
        {error && (
          <AdminFeedback
            id={errorId}
            variant="error"
            title="Penghapusan gagal"
            className="mt-5"
          >
            {error}
          </AdminFeedback>
        )}
        <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            autoFocus
            className="min-h-12 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={pending}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-red-800 active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending && (
              <span
                aria-hidden="true"
                className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none"
              />
            )}
            {pending ? "Menghapus..." : "Ya, hapus"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
