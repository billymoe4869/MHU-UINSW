"use client";

import { useEffect, useState } from "react";
import { MdClose } from "react-icons/md";
import AdminFeedback from "./AdminFeedback";

const notificationEventName = "admin:notification";

export function notifyAdmin(notification) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent(notificationEventName, { detail: notification }),
  );
}

export default function AdminNotificationHost() {
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    function handleNotification(event) {
      const { variant, title, message } = event.detail || {};
      if (!["success", "error"].includes(variant)) return;
      if (typeof title !== "string" || typeof message !== "string") return;

      setNotification({ variant, title, message, id: Date.now() });
    }

    window.addEventListener(notificationEventName, handleNotification);
    return () =>
      window.removeEventListener(notificationEventName, handleNotification);
  }, []);

  useEffect(() => {
    if (!notification) return undefined;

    const timeout = window.setTimeout(() => setNotification(null), 6000);
    return () => window.clearTimeout(timeout);
  }, [notification]);

  if (!notification) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 z-[100] sm:left-auto sm:right-6 sm:w-96">
      <div className="relative">
        <AdminFeedback
          variant={notification.variant}
          title={notification.title}
          className="pr-12 shadow-xl"
        >
          {notification.message}
        </AdminFeedback>
        <button
          type="button"
          onClick={() => setNotification(null)}
          aria-label="Tutup notifikasi"
          className="absolute right-2 top-2 flex size-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-black/5 hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-slate-700"
        >
          <MdClose aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
