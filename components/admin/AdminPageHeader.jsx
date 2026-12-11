import Link from "next/link";
import { MdAdd } from "react-icons/md";

export default function AdminPageHeader({
  eyebrow,
  title,
  description,
  actionHref,
  actionLabel,
}) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <p className="mb-2 text-sm font-semibold text-blue-800">{eyebrow}</p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-6 text-slate-600">
          {description}
        </p>
      </div>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="cta-button inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-lg px-5 py-3 text-base font-semibold sm:w-auto"
        >
          <MdAdd className="size-5" aria-hidden="true" />
          {actionLabel}
        </Link>
      )}
    </header>
  );
}
