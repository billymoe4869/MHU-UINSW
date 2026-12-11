import Link from "next/link";
import { MdArrowBack } from "react-icons/md";

export const adminFieldGroupClassName = "flex min-w-0 flex-col gap-2";
export const adminLabelClassName =
  "text-sm font-medium text-slate-800";
export const adminInputClassName =
  "min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 transition-colors duration-200 placeholder:text-slate-500 hover:border-slate-400 focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-100";
export const adminTextareaClassName =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base leading-6 text-slate-900 transition-colors duration-200 placeholder:text-slate-500 hover:border-slate-400 focus:border-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-100";
export const adminFileInputClassName =
  "sr-only peer";
export const adminFileLabelClassName =
  "inline-flex min-h-12 w-fit cursor-pointer items-center rounded-lg border border-dashed border-blue-300 bg-blue-50 px-4 py-3 text-base font-medium text-blue-900 transition-colors duration-200 hover:border-blue-500 hover:bg-blue-100 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-800";

export default function AdminFormShell({
  title,
  description,
  backHref,
  backLabel,
  eyebrow = "Pengelolaan konten",
  className = "",
  children,
}) {
  return (
    <section className={`mx-auto w-full max-w-4xl space-y-6 ${className}`}>
      <Link
        href={backHref}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg pr-3 text-sm font-medium text-blue-800 transition-colors duration-200 hover:text-blue-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
      >
        <MdArrowBack className="size-5" aria-hidden="true" />
        {backLabel}
      </Link>

      <header>
        <p className="mb-2 text-sm font-semibold text-blue-800">{eyebrow}</p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-6 text-slate-600">
          {description}
        </p>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
        {children}
      </div>
    </section>
  );
}
