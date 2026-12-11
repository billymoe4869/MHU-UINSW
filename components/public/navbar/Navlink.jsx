"use client";

import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";

export default function Navlink({ href, label, close }) {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      onClick={close}
      aria-current={isActive ? "page" : undefined}
      className={clsx(
        "relative inline-flex min-h-12 w-full items-center rounded-lg px-4 py-3 text-base font-medium transition-colors duration-200 after:absolute after:bottom-1 after:left-4 after:right-4 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[var(--cta-gold-active)] after:transition-transform after:duration-200 hover:bg-[var(--brand-blue-pale)] hover:text-[var(--brand-blue-deep)] hover:after:scale-x-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] lg:min-h-11 lg:w-auto lg:px-2.5 lg:py-0 lg:text-sm lg:after:left-2.5 lg:after:right-2.5 lg:hover:bg-[var(--brand-blue-pale)]",
        isActive
          ? "bg-[var(--brand-blue-pale)] font-semibold text-[var(--brand-blue-deep)] after:scale-x-100 lg:bg-transparent"
          : "text-slate-700",
      )}
    >
      {label}
    </Link>
  );
}
