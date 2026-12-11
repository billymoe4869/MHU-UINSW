import { MdInbox } from "react-icons/md";

export default function AdminDataTable({
  caption,
  columns,
  rows,
  emptyTitle,
  emptyDescription,
  tone = "default",
}) {
  const isPengurus = tone === "pengurus";
  if (rows.length === 0) {
    return (
      <div className={`rounded-2xl border border-dashed px-5 py-12 text-center sm:px-8 ${isPengurus ? "border-amber-300 bg-[var(--admin-pengurus-paper)]" : "border-blue-200 bg-white"}`}>
        <span className={`mx-auto flex size-12 items-center justify-center rounded-full ${isPengurus ? "bg-[var(--admin-pengurus-divisions-soft)] text-[var(--admin-pengurus-divisions)]" : "bg-blue-50 text-blue-800"}`}>
          <MdInbox className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-lg font-semibold text-slate-900">
          {emptyTitle}
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-base leading-6 text-slate-600">
          {emptyDescription}
        </p>
      </div>
    );
  }

  const mobileColumns = columns.filter((column) => !column.mobileHidden);

  return (
    <>
      <ul className="space-y-3 md:hidden" aria-label={caption}>
        {rows.map((row) => (
          <li
            key={row.id}
            className={`rounded-xl border p-4 shadow-sm ${isPengurus ? "border-[var(--admin-pengurus-people-soft)] bg-[var(--admin-pengurus-paper)]" : "border-slate-200 bg-white"}`}
          >
            <dl className="divide-y divide-slate-100">
              {mobileColumns.map((column) => (
                <div
                  key={column.key}
                  className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <dt className="shrink-0 text-sm font-medium text-slate-600">
                    {column.label}
                  </dt>
                  <dd
                    className={`min-w-0 text-right text-base text-slate-900 ${
                      column.key === "actions" ? "flex justify-end" : ""
                    }`}
                  >
                    {row.cells[column.key]}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      <div className={`hidden overflow-x-auto rounded-2xl border bg-white shadow-sm md:block ${isPengurus ? "border-[var(--admin-pengurus-people-soft)]" : "border-slate-200"}`}>
        <table className="w-full min-w-[640px] border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className={`border-b border-slate-200 ${isPengurus ? "bg-[var(--admin-pengurus-divisions-soft)]" : "bg-slate-50"}`}>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`px-4 py-4 text-sm font-semibold text-slate-700 ${
                    column.className || ""
                  }`}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr
                key={row.id}
                className={`transition-colors duration-150 ${isPengurus ? "hover:bg-[var(--admin-pengurus-people-soft)]" : "hover:bg-blue-50/60"}`}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-4 py-4 align-middle text-sm text-slate-800 ${
                      column.className || ""
                    }`}
                  >
                    {row.cells[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
