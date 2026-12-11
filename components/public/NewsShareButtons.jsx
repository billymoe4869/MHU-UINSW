"use client";

import { useState } from "react";
import {
  FaInstagram,
  FaThreads,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";

export default function NewsShareButtons({ title }) {
  const [status, setStatus] = useState("");

  function getPageUrl() {
    return window.location.href;
  }

  function openShareWindow(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function copyPageUrl(successMessage = "Tautan berita berhasil disalin.") {
    try {
      await navigator.clipboard.writeText(getPageUrl());
      setStatus(successMessage);
    } catch {
      setStatus(
        "Tautan tidak dapat disalin. Silakan salin alamat halaman dari bilah alamat.",
      );
    }
  }

  async function shareToInstagram() {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: title,
          url: getPageUrl(),
        });
        setStatus("");
      } catch (error) {
        if (error.name === "AbortError") return;
        await copyPageUrl(
          "Tautan berita disalin. Tempelkan tautan tersebut saat membagikan di Instagram.",
        );
      }
      return;
    }

    await copyPageUrl(
      "Tautan berita disalin. Tempelkan tautan tersebut saat membagikan di Instagram.",
    );
  }

  const pageUrl = () => encodeURIComponent(getPageUrl());
  const encodedTitle = () => encodeURIComponent(title);

  return (
    <section
      aria-labelledby="news-share-heading"
      className="mt-10 border-t border-sky-100 pt-6"
    >
      <h2
        id="news-share-heading"
        className="mb-4 text-lg font-semibold text-slate-900"
      >
        Bagikan berita
      </h2>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() =>
            openShareWindow(
              `https://wa.me/?text=${encodeURIComponent(
                `${title} ${getPageUrl()}`,
              )}`,
            )
          }
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-green-600 hover:text-green-700 active:translate-y-0"
        >
          <FaWhatsapp aria-hidden="true" className="size-4 text-green-600" />
          WhatsApp
        </button>
        <button
          type="button"
          onClick={shareToInstagram}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-pink-600 hover:text-pink-700 active:translate-y-0"
        >
          <FaInstagram aria-hidden="true" className="size-4 text-pink-600" />
          Instagram
        </button>
        <button
          type="button"
          onClick={() =>
            openShareWindow(
              `https://www.threads.net/intent/post?text=${encodeURIComponent(
                `${title} ${getPageUrl()}`,
              )}`,
            )
          }
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-900 hover:text-slate-950 active:translate-y-0"
        >
          <FaThreads aria-hidden="true" className="size-4" />
          Threads
        </button>
        <button
          type="button"
          onClick={() =>
            openShareWindow(
              `https://twitter.com/intent/tweet?text=${encodedTitle()}&url=${pageUrl()}`,
            )
          }
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-900 hover:text-slate-950 active:translate-y-0"
        >
          <FaXTwitter aria-hidden="true" className="size-4" />
          X
        </button>
        <button
          type="button"
          onClick={() => copyPageUrl()}
          className="inline-flex min-h-11 items-center rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-sky-800 hover:text-sky-900 active:translate-y-0"
        >
          Salin tautan
        </button>
      </div>
      <p className="mt-3 min-h-5 text-sm text-slate-600" role="status">
        {status ||
          "Untuk Instagram, gunakan menu berbagi perangkat atau salin tautan."}
      </p>
    </section>
  );
}
