"use client";

import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineErrorOutline, MdRefresh } from "react-icons/md";

export default function Error({ error, reset }) {
  const reportCode = error?.digest;
  const message = [
    "Halo, saya mengalami kendala saat menggunakan website HMPS MHU.",
    `Kode laporan: ${reportCode || "tidak tersedia"}.`,
    "Halaman yang dibuka: (isi nama halaman).",
    "Aktivitas sebelum error: (isi singkat).",
  ].join("\n");
  const whatsappUrl = `https://wa.me/6285624154733?text=${encodeURIComponent(message)}`;

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--color-background)] px-4 py-10 text-[var(--brand-blue-deep)]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-2 bg-[var(--cta-gold)]"
      />
      <main className="relative w-full max-w-2xl">
        <section
          aria-labelledby="error-title"
          className="overflow-hidden rounded-3xl border border-[var(--brand-blue-line)] bg-white shadow-[0_24px_70px_rgba(7,57,95,0.12)]"
        >
          <header className="flex items-center gap-3 bg-[var(--brand-blue-deep)] px-6 py-5 text-white sm:px-8">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--cta-gold)] text-[var(--brand-blue-deep)]">
              <MdOutlineErrorOutline className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold">HMPS MHU</p>
              <p className="text-xs text-white/75">Pusat bantuan situs</p>
            </div>
          </header>

          <div className="px-6 py-8 sm:px-8 sm:py-10">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--brand-blue)]">
              Terjadi gangguan
            </p>
            <h1
              id="error-title"
              className="mt-3 text-3xl font-bold tracking-tight text-[var(--brand-blue-deep)] sm:text-4xl"
            >
              Halaman belum bisa dimuat
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
              Maaf, ada kendala tak terduga saat memuat halaman ini. Coba muat
              ulang. Jika masalah berlanjut, laporkan kepada developer melalui
              WhatsApp.
            </p>

            <div className="mt-7 rounded-2xl border border-[var(--brand-blue-line)] bg-[var(--brand-blue-pale)] p-4 sm:p-5">
              <p className="text-sm font-semibold text-[var(--brand-blue-deep)]">
                Informasi untuk laporan
              </p>
              {reportCode ? (
                <p className="mt-2 text-sm text-slate-700">
                  Kode laporan:{" "}
                  <code className="break-all rounded bg-white px-2 py-1 font-semibold text-[var(--brand-blue-deep)]">
                    {reportCode}
                  </code>
                </p>
              ) : (
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Kode laporan tidak tersedia. Saat menghubungi developer,
                  sebutkan halaman yang dibuka dan aktivitas terakhir sebelum
                  kendala muncul.
                </p>
              )}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={reset}
                className="cta-button inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
              >
                <MdRefresh className="size-5" aria-hidden="true" />
                Coba muat ulang
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="error-whatsapp-button inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-center text-sm font-bold"
              >
                <FaWhatsapp className="size-5 shrink-0" aria-hidden="true" />
                <span>Hubungi developer via WhatsApp</span>
              </a>
            </div>
            <p className="mt-2 text-center text-xs text-slate-500">
              Chat akan terbuka ke +62 856-2415-4733 dengan pesan laporan
              terisi.
            </p>

            <div className="mt-7 border-t border-slate-200 pt-5 text-center">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-semibold text-[var(--brand-blue)] underline decoration-[var(--cta-gold)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--brand-blue-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
              >
                Kembali ke beranda
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
