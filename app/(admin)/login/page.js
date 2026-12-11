import LoginForm from "@/components/admin/form/LoginForm";
import Logo from "@/components/public/Logo";
import Link from "next/link";
import {
  MdArticle,
  MdAccountTree,
  MdCampaign,
  MdEvent,
  MdShoppingBag,
} from "react-icons/md";

export const metadata = {
  title: "Masuk ke Panel Admin MHU",
  description: "Masuk untuk mengelola konten website MHU.",
  robots: {
    index: false,
    follow: false,
  },
};

const contentAreas = [
  { label: "Berita", icon: MdArticle },
  { label: "Pengumuman", icon: MdCampaign },
  { label: "Kegiatan", icon: MdEvent },
  { label: "Pengurus", icon: MdAccountTree },
  { label: "Produk", icon: MdShoppingBag },
];

export default function LoginPage() {
  return (
    <main className="login-page flex min-h-svh items-center justify-center bg-[var(--login-background)] px-3 py-6 sm:px-6 sm:py-10">
      <section
        aria-labelledby="login-page-title"
        className="grid w-full max-w-[1080px] overflow-hidden rounded-2xl bg-white shadow-[0_20px_48px_rgba(30,64,175,0.12)] sm:rounded-3xl lg:min-h-[640px] lg:grid-cols-[1.05fr_0.95fr]"
      >
        <aside className="flex flex-col justify-between gap-10 bg-[var(--login-primary)] p-5 text-white sm:gap-12 sm:p-9 lg:p-12">
          <div>
            <Link
              href="/"
              aria-label="Kunjungi situs publik MHU"
              className="inline-flex min-h-12 items-center gap-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span className="flex size-12 items-center justify-center overflow-hidden rounded-xl bg-[var(--color-text)] [&_svg]:size-12">
                <Logo />
              </span>
              <span>
                <span className="block text-sm font-semibold tracking-wide">
                  HMPS MHU
                </span>
                <span className="mt-0.5 block text-sm text-blue-100">
                  UINSW Kediri
                </span>
              </span>
            </Link>

            <div className="mt-8 sm:mt-12">
              <p className="mb-3 text-sm font-medium text-blue-100">
                Portal administrasi
              </p>
              <h1
                id="login-page-title"
                className="max-w-lg text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
              >
                Dashboard administrasi MHU
              </h1>
              <p className="mt-4 max-w-md text-base leading-7 text-blue-100">
                Kelola berita, pengumuman, kegiatan, kepengurusan, dan produk.
              </p>
            </div>

            <ul className="mt-8 hidden grid-cols-2 gap-3 sm:mt-10 sm:grid">
              {contentAreas.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="flex min-h-12 items-center gap-2.5 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm font-medium text-white sm:gap-3 sm:px-4"
                >
                  <Icon
                    className="size-5 shrink-0 text-white"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/"
            className="inline-flex min-h-11 w-fit items-center rounded-lg text-sm font-medium text-white underline decoration-white/60 underline-offset-4 transition-colors duration-200 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Kunjungi situs publik
          </Link>
        </aside>

        <section className="flex items-center justify-center p-5 sm:p-9 lg:p-12">
          <div className="w-full max-w-[400px]">
            <p className="text-sm font-medium text-[var(--login-primary)]">
              Akses administrator
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              Masuk ke dashboard
            </h2>
            <p className="mt-3 text-base leading-6 text-[var(--login-muted)]">
              Gunakan email dan kata sandi akun admin Anda.
            </p>
            <LoginForm />
            <p className="mt-7 border-t border-[var(--login-border)] pt-5 text-sm leading-6 text-[var(--login-muted)]">
              Halaman ini digunakan untuk mengelola konten website MHU.
            </p>
          </div>
        </section>
      </section>
    </main>
  );
}
