"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function SideLink({ href, label, icon: Icon, onClick }) {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={clsx(
        "group relative flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
        isActive
          ? "bg-white/10 text-white"
          : "text-slate-300 hover:bg-white/5 hover:text-white",
      )}
    >
      <span
        className={clsx(
          "absolute inset-y-2 left-0 w-1 rounded-r-full bg-green-400 transition-opacity",
          isActive ? "opacity-100" : "opacity-0",
        )}
        aria-hidden="true"
      />
      {Icon ? <Icon className="size-5 shrink-0" aria-hidden="true" /> : null}
      <span>{label}</span>
    </Link>
  );
}