export default function AdminStatusBadge({ status }) {
  const isPublished = status === "PUBLISHED";

  return (
    <span
      className={`inline-flex min-h-7 items-center rounded-full px-3 py-1 text-sm font-medium ${
        isPublished
          ? "bg-emerald-100 text-emerald-900"
          : "bg-slate-100 text-slate-700"
      }`}
    >
      {isPublished ? "Terbit" : "Draf"}
    </span>
  );
}
