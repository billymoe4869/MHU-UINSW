import Image from "next/image";
import { getSiteSettings } from "@/lib/service/siteSetting";

export default async function ProfilPage() {
  const settings = await getSiteSettings();

  return (
    <div className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <header className="mb-9 max-w-3xl border-b border-sky-100 pb-7 md:mb-12 md:pb-9">
          <p className="mb-3 text-sm font-semibold tracking-wide text-sky-800">
            Manajemen Haji dan Umrah
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Profil HMPS Manajemen Haji dan Umrah
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 md:text-lg">
            Universitas Islam Negeri Syekh Wasil Kediri.
          </p>
        </header>

        {settings ? (
          <>
            {settings.organizationImageUrl && (
              <div className="relative mb-10 aspect-[16/7] w-full overflow-hidden rounded-3xl bg-sky-50">
                <Image
                  src={settings.organizationImageUrl}
                  alt="Dokumentasi Program Studi Manajemen Haji dan Umrah"
                  fill
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-cover"
                  priority
                />
              </div>
            )}

            <section aria-labelledby="profile-about-title" className="mb-10">
              <h2
                id="profile-about-title"
                className="text-2xl font-bold tracking-tight text-slate-900"
              >
                Tentang program studi
              </h2>
              <div className="mt-4 max-w-4xl whitespace-pre-line text-base leading-8 text-slate-700">
                {settings.profile}
              </div>
            </section>

            <div className="grid gap-5 md:grid-cols-2">
              <section className="rounded-2xl border border-sky-100 bg-sky-50 p-6 sm:p-7">
                <h2 className="text-xl font-bold text-slate-900">Visi</h2>
                <p className="mt-3 whitespace-pre-line text-base leading-7 text-slate-700">
                  {settings.vision}
                </p>
              </section>

              <section className="rounded-2xl border border-sky-100 bg-sky-50 p-6 sm:p-7">
                <h2 className="text-xl font-bold text-slate-900">Misi</h2>
                <p className="mt-3 whitespace-pre-line text-base leading-7 text-slate-700">
                  {settings.mission}
                </p>
              </section>
            </div>
          </>
        ) : (
          <p className="mb-10 rounded-2xl border border-sky-100 bg-sky-50 px-5 py-8 text-slate-600">
            Informasi profil program studi belum tersedia.
          </p>
        )}
      </div>

    </div>
  );
}
