"use client";

import Link from "next/link";
import Navlink from "@/components/public/navbar/Navlink";
import Logo from "../Logo";
import { IoCloseSharp, IoMenuSharp } from "react-icons/io5";
import { useEffect, useRef, useState } from "react";

const menus = [
  { label: "Beranda", href: "/" },
  { label: "Profil", href: "/profil" },
  { label: "Kepengurusan", href: "/kepengurusan" },
  { label: "Berita", href: "/berita" },
  { label: "Pengumuman", href: "/pengumuman" },
  { label: "Kegiatan", href: "/kegiatan" },
  { label: "Produk", href: "/produk" },
];

export default function Navbar({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !dialogRef.current) return undefined;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    function closeOnEscape(event) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setIsOpen(false);
    }

    document.body.style.overflow = "hidden";
    dialog.showModal();
    closeButtonRef.current?.focus();
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--brand-blue-line)] bg-white/95 shadow-[0_6px_20px_rgba(7,57,95,0.06)] backdrop-blur-md">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="HMPS MHU UINSW Kediri - Beranda"
          className="flex min-w-0 shrink-0 items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-blue)]"
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-text)] [&_svg]:size-12">
            <Logo />
          </span>
          <span className="min-w-0">
            <span className="block text-base font-bold leading-5 tracking-wide text-[var(--brand-blue-deep)] sm:text-lg">
              HMPS MHU
            </span>
            <span className="mt-1 block truncate text-xs font-medium text-slate-600 sm:text-sm">
              UIN Syekh Wasil Kediri
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden min-w-0 items-center gap-3 lg:flex"
        >
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {menus.map((menu) => (
              <li key={menu.href}>
                <Navlink href={menu.href} label={menu.label} />
              </li>
            ))}
          </ul>
          <div className="shrink-0">{children}</div>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Buka menu navigasi"
          aria-expanded={isOpen}
          aria-controls="public-mobile-navigation"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-[var(--brand-blue-line)] px-3 text-sm font-semibold text-[var(--brand-blue-deep)] transition-colors duration-200 hover:bg-[var(--brand-blue-pale)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] lg:hidden"
        >
          <IoMenuSharp className="size-5" aria-hidden="true" />
          <span>Menu</span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        id="public-mobile-navigation"
        aria-labelledby="public-mobile-navigation-title"
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
        className="fixed inset-y-0 right-0 m-0 h-dvh w-[min(88vw,24rem)] max-w-none border-0 bg-white p-0 text-left text-slate-900 shadow-2xl backdrop:bg-slate-950/45 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col">
          <div className="flex min-h-[76px] items-center justify-between border-b border-[var(--brand-blue-line)] px-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-blue)]">
                HMPS MHU
              </p>
              <h2
                id="public-mobile-navigation-title"
                className="mt-1 text-lg font-semibold text-[var(--brand-blue-deep)]"
              >
                Navigasi
              </h2>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Tutup menu navigasi"
              className="grid size-11 place-items-center rounded-lg text-slate-700 transition-colors duration-200 hover:bg-[var(--brand-blue-pale)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
            >
              <IoCloseSharp className="size-6" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Navigasi seluler"
            className="flex-1 overflow-y-auto px-4 py-5"
          >
            <ul className="space-y-1">
              {menus.map((menu) => (
                <li key={menu.href}>
                  <Navlink
                    href={menu.href}
                    label={menu.label}
                    close={closeMenu}
                  />
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-[var(--brand-blue-line)] p-4">
            {children}
          </div>
        </div>
      </dialog>
    </header>
  );
}
