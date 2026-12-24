"use client";

import Link from "next/link";
import SideLink from "./SideLink";
import { signOut } from "next-auth/react";
import { IoLogOutOutline } from "react-icons/io5";
import {
  MdArticle,
  MdAccountTree,
  MdCampaign,
  MdClose,
  MdDashboard,
  MdEvent,
  MdMenu,
  MdOpenInNew,
  MdShoppingBag,
  MdFactCheck
} from "react-icons/md";
import { useEffect, useState } from "react";
import Logo from "../public/Logo";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    function closeOnEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const menuSide = [
    { label: "Beranda", href: "/dashboard", icon: MdDashboard },
    { label: "Pengurus", href: "/dashboard/pengurus", icon: MdAccountTree },
    { label: "Berita", href: "/dashboard/berita", icon: MdArticle },
    { label: "Pengumuman", href: "/dashboard/pengumuman", icon: MdCampaign },
    { label: "Kegiatan", href: "/dashboard/kegiatan", icon: MdEvent },
    { label: "Produk", href: "/dashboard/produk", icon: MdShoppingBag },
    {label: "Absensi", href: "/dashboard/absensi", icon: MdFactCheck},
    { label: "Situs publik", href: "/", icon: MdOpenInNew },
  ];

  return (
    <div className="lg:sticky lg:top-0 lg:h-dvh">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:hidden">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <span className="flex size-10 items-center justify-center overflow-hidden rounded-xl bg-[var(--color-text)] [&_svg]:size-10">
            <Logo />
          </span>
          <span className="text-sm font-bold tracking-wide text-slate-800">
            MHU <span className="font-medium text-slate-500">Admin</span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Buka menu navigasi"
          aria-expanded={open}
          aria-controls="admin-sidebar"
          className="flex size-11 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          <MdMenu className="size-6" aria-hidden="true" />
        </button>
      </header>

      {open && (
        <div
          onClick={() => setOpen(false)}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        id="admin-sidebar"
        aria-label="Navigasi dashboard admin"
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(84vw,280px)] flex-col bg-[#1E40AF] px-4 pb-5 pt-4 text-white transition-[transform,visibility] duration-300 lg:sticky lg:top-0 lg:z-20 lg:h-full lg:w-full lg:translate-x-0 lg:visible ${
          open ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex min-h-16 items-center justify-between border-b border-white/10 pb-4">
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="flex size-12 items-center justify-center overflow-hidden rounded-xl bg-[var(--color-text)] [&_svg]:size-12">
              <Logo />
            </span>
            <span>
              <span className="block text-sm font-bold tracking-wide">MHU</span>
              <span className="mt-0.5 block text-xs text-slate-300">
                Panel administrator
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Tutup menu navigasi"
            className="flex size-11 items-center justify-center rounded-xl text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
          >
            <MdClose className="size-6" aria-hidden="true" />
          </button>
        </div>

        <nav className="mt-7 flex-1" aria-label="Menu utama">
          <p className="mb-3 px-3 text-[13px] font-semibold text-white/75">
            MENU UTAMA
          </p>
          <ul className="flex flex-col gap-1.5">
            {menuSide.map(({ href, label, icon }) => (
              <li key={href}>
                <SideLink
                  href={href}
                  label={label}
                  icon={icon}
                  onClick={() => setOpen(false)}
                />
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-white/10 pt-4">
          <button
            type="button"
            className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            <IoLogOutOutline className="size-5" aria-hidden="true" />
            Keluar dari dashboard
          </button>
        </div>
      </aside>
    </div>
  );
}
