"use client";

import Image from "next/image";
import Link from "next/link";
import { GoArrowRight } from "react-icons/go";
import { useEffect, useState } from "react";

const slides = [
  "/hero/12.png",
  "/hero/foto_5.jpeg",
  "/hero/foto_6.jpeg",
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const currentSlide = slides[currentIndex];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let intervalId;

    const updateInterval = () => {
      if (intervalId) window.clearInterval(intervalId);
      if (isPaused || mediaQuery.matches) return;

      intervalId = window.setInterval(() => {
        setCurrentIndex((index) => (index + 1) % slides.length);
      }, 6500);
    };

    updateInterval();
    mediaQuery.addEventListener("change", updateInterval);

    return () => {
      if (intervalId) window.clearInterval(intervalId);
      mediaQuery.removeEventListener("change", updateInterval);
    };
  }, [isPaused]);

  function showPreviousSlide() {
    setCurrentIndex((index) => (index - 1 + slides.length) % slides.length);
  }

  function showNextSlide() {
    setCurrentIndex((index) => (index + 1) % slides.length);
  }

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero__background" aria-hidden="true">
        <Image
          key={currentSlide}
          src={currentSlide}
          alt=""
          fill
          priority={currentIndex === 0}
          sizes="100vw"
          className="home-hero__photo"
        />
        <div className="home-hero__shade" />
      </div>

      <div className="home-hero__inner">
        <div className="home-hero__copy">
          <p className="home-hero__eyebrow">
            <span aria-hidden="true" />
            HMPS MHU · UIN Syekh Wasil Kediri
          </p>
          <h1 id="home-hero-title" className="home-hero__title">
            Manajemen <br /> Haji dan Umrah
          </h1>
          <p className="home-hero__lead">
            Informasi program studi, kegiatan mahasiswa, pengumuman, dan kabar
            terbaru dari HMPS MHU UINSW.
          </p>
          <div className="home-hero__actions">
            <Link href="/profil" className="home-button">
              Lihat profil program
              <GoArrowRight aria-hidden="true" />
            </Link>
            <Link href="/berita" className="home-text-link">
              Baca berita
            </Link>
          </div>
        </div>
      </div>

      <div
        className="home-hero__controls"
        role="group"
        aria-label="Kontrol foto latar"
      >
        <button
          type="button"
          className="home-hero__control"
          onClick={showPreviousSlide}
          aria-label="Tampilkan foto sebelumnya"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path
              d="m14.5 5-7 7 7 7"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </button>
        <span className="home-hero__counter" aria-hidden="true">
          {String(currentIndex + 1).padStart(2, "0")} /{" "}
          {String(slides.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          className="home-hero__control"
          onClick={showNextSlide}
          aria-label="Tampilkan foto berikutnya"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path
              d="m9.5 5 7 7-7 7"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </button>
        <span className="home-hero__control-divider" aria-hidden="true" />
        <button
          type="button"
          className="home-hero__control home-hero__autoplay"
          onClick={() => setIsPaused((paused) => !paused)}
          aria-label={isPaused ? "Lanjutkan pergantian foto" : "Jeda pergantian foto"}
        >
          {isPaused ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path
                d="m8 5 11 7-11 7V5Z"
                fill="currentColor"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path
                d="M8 5v14M16 5v14"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
