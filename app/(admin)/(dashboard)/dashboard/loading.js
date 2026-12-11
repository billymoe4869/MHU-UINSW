export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Memuat ringkasan dashboard"
      className="mx-auto w-full max-w-[1600px] space-y-8"
    >
      <div className="h-36 rounded-2xl bg-blue-200 motion-safe:animate-pulse sm:h-40" />

      <section aria-hidden="true">
        <div className="mb-4 h-6 w-48 rounded bg-blue-100 motion-safe:animate-pulse" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
          {[...Array(5)].map((_, index) => (
            <div
              key={index}
              className="h-32 rounded-2xl border border-blue-100 bg-white motion-safe:animate-pulse"
            />
          ))}
        </div>
      </section>

      <section
        aria-hidden="true"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="h-20 rounded-2xl border border-blue-100 bg-white motion-safe:animate-pulse"
          />
        ))}
      </section>

      <section
        aria-hidden="true"
        className="grid gap-5 xl:grid-cols-2"
      >
        {[...Array(2)].map((_, index) => (
          <div
            key={index}
            className="h-[340px] rounded-2xl border border-blue-100 bg-white motion-safe:animate-pulse"
          />
        ))}
      </section>

      <span className="sr-only">Mohon tunggu, ringkasan sedang dimuat.</span>
    </div>
  );
}

