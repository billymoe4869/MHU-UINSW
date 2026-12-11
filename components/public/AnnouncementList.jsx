"use client";

import { useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";

export default function AnnouncementList({ data, variant }) {
  const [openId, setOpenId] = useState(null);
  const isHome = variant === "home";
  const isArchive = variant === "archive";

  function toggleOpen(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  if (data.length === 0) {
    return (
      <p className={isHome ? "home-empty-state" : "text-stone-400"}>
        Belum ada pengumuman untuk ditampilkan.
      </p>
    );
  }

  return (
    <div
      className={isHome ? "home-announcement-list" : "flex flex-col gap-3"}
    >
      {data.map((item, index) => {
        const isOpen = openId === item.id;
        const contentId = `announcement-${item.id}`;
        const formattedDate = item.publishedAt
          ? new Date(item.publishedAt).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          : null;

        return (
          <div
            key={item.id}
            className={
              isHome
                ? "home-announcement-item"
                : "overflow-hidden rounded-2xl border border-sky-100 bg-white transition-colors hover:border-sky-200"
            }
          >
            <button
              onClick={() => toggleOpen(item.id)}
              className={
                isHome
                  ? "home-announcement-trigger"
                  : `group flex min-h-20 w-full items-center gap-4 p-4 text-left transition hover:bg-sky-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-800 sm:p-5 ${
                      isArchive && index === 0 ? "bg-sky-50/70" : ""
                    }`
              }
              aria-expanded={isOpen}
              aria-controls={contentId}
            >
              <div className={isHome ? "home-announcement-trigger__copy" : ""}>
                <h3
                  className={
                    isHome
                      ? "home-card-title"
                      : "font-semibold leading-snug text-slate-900"
                  }
                >
                  {item.title}
                </h3>
                {formattedDate && (
                  <p
                    className={
                      isHome
                        ? "home-card-meta"
                        : "mt-2 text-sm text-slate-500"
                    }
                  >
                    {formattedDate}
                  </p>
                )}
              </div>
              <MdKeyboardArrowDown
                aria-hidden="true"
                className={`size-6 ${
                  isHome ? "text-(--home-blue)" : "text-stone-400"
                } shrink-0 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              id={contentId}
              hidden={!isOpen}
              className={
                isHome
                  ? "home-announcement-content"
                  : "whitespace-pre-line border-t border-sky-100 px-4 py-5 text-base leading-7 text-slate-700 sm:px-5"
              }
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
