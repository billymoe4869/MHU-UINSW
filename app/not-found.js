import Link from "next/link";
import { MdAccountTree, MdHome } from "react-icons/md";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--color-background)] px-4 py-10 text-[var(--brand-blue-deep)]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-2 bg-[var(--cta-gold)]"
      />
      <main className="relative w-full max-w-4xl">
        <section
          aria-labelledby="not-found-title"
          className="overflow-hidden rounded-3xl border border-[var(--brand-blue-line)] bg-white shadow-[0_24px_70px_rgba(7,57,95,0.12)] md:grid md:grid-cols-[0.8fr_1.2fr]"
        >
          <div
            aria-hidden="true"
            className="flex min-h-52 flex-col justify-center bg-[var(--brand-blue-deep)] px-7 py-8 text-white sm:px-10 md:min-h-full"
          >
            <p className="text-[clamp(6rem,17vw,9rem)] font-bold leading-none tracking-[-0.08em] text-white">
              404
            </p>
            <span className="mt-5 h-1 w-16 rounded-full bg-[var(--cta-gold)]" />
          </div>

          <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--brand-blue)]">
              Halaman tidak ditemukan
            </p>
            <h1
              id="not-found-title"
              className="mt-3 text-3xl font-bold tracking-tight text-[var(--brand-blue-deep)] sm:text-4xl"
            >
              Alamat ini tidak memiliki halaman aktif.
            </h1>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Tautan mungkin sudah berubah atau alamat yang Anda masukkan
              keliru. Pilih salah satu tujuan berikut untuk melanjutkan.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/"
                className="cta-button inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
              >
                <MdHome className="size-5" aria-hidden="true" />
                Ke beranda
              </Link>
              <Link
                href="/kepengurusan"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--brand-blue-line)] bg-[var(--brand-blue-pale)] px-5 py-3 text-sm font-bold text-[var(--brand-blue-deep)] transition-colors hover:bg-[var(--brand-blue-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
              >
                <MdAccountTree className="size-5" aria-hidden="true" />
                Lihat kepengurusan
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
