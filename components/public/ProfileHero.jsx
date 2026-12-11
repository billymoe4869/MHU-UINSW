import { getSiteSettings } from "@/lib/service/siteSetting";
import Image from "next/image";
import Link from "next/link";

export default async function ProfileHero() {
  const profil = await getSiteSettings();

  return (
    <section className="home-profile" aria-labelledby="home-profile-title">
      <div className="home-profile__inner">
        <div className="home-profile__copy">
          <p className="home-section__eyebrow">Tentang HMPS Manajemen Haji dan Umrah</p>
          <h2 id="home-profile-title" className="home-section__title">
            Profil HMPS MHU UINSW
          </h2>
          <p className="home-profile__body">
            {profil?.profile || "Informasi profil program studi belum tersedia."}
          </p>
          <Link href="/profil" className="home-section__link">
            Kenali profil program
            <svg
              className="home-arrow-icon"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>
        <div className="home-profile__image">
          {profil?.organizationImageUrl ? (
            <Image
              src={profil.organizationImageUrl}
              alt="Dokumentasi profil program studi Manajemen Haji dan Umrah"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <Image
              src="/hero/foto_5.jpeg"
              alt="Mahasiswa Manajemen Haji dan Umrah berfoto bersama"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
        </div>
      </div>
    </section>
  );
}
