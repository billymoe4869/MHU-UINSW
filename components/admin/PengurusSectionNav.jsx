import Link from "next/link";

const sections = [
  { href: "/dashboard/pengurus", label: "Struktur" },
  { href: "/dashboard/pengurus/anggota", label: "Master Anggota" },
  { href: "/dashboard/pengurus/divisi", label: "Master Divisi" },
  { href: "/dashboard/pengurus/periode", label: "Master Periode" },
];

export default function PengurusSectionNav({ active }) {
  return (
    <nav
      aria-label="Navigasi pengelolaan kepengurusan"
      className="flex flex-wrap gap-2 border-b border-amber-300/70 pb-4"
    >
      {sections.map((section) => (
        <Link
          key={section.href}
          href={section.href}
          aria-current={active === section.label ? "page" : undefined}
          className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
            active === section.label
              ? "border-[var(--cta-gold-active)] bg-[var(--cta-gold)] text-[var(--brand-blue-deep)] shadow-sm"
                : "border-amber-200 bg-[var(--admin-pengurus-paper)] text-slate-700 hover:border-amber-400 hover:bg-amber-50"
          }`}
        >
          {section.label}
        </Link>
      ))}
    </nav>
  );
}
