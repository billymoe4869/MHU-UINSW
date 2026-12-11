"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";

const fieldClassName =
  "h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none transition-colors duration-200 placeholder:text-slate-500 hover:border-slate-400 focus:border-blue-800 focus:ring-4 focus:ring-blue-100";

export default function LoginForm() {
  const [isPending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const errorSummaryRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    if (error) errorSummaryRef.current?.focus();
  }, [error]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setPending(true);
    setError("");

    const formData = new FormData(event.currentTarget);

    try {
      const response = await signIn("credentials", {
        redirect: false,
        email: formData.get("email"),
        password: formData.get("password"),
      });

      if (!response || response.error || response.ok === false) {
        setError({
          kind: "credentials",
          message: "Email atau kata sandi tidak sesuai.",
        });
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError({
        kind: "connection",
        message: "Layanan masuk tidak dapat dihubungi. Coba lagi.",
      });
    } finally {
      setPending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={isPending}
      className="mt-7 space-y-5"
    >
      {error ? (
        <div
          ref={errorSummaryRef}
          id="login-error-summary"
          tabIndex={-1}
          role="alert"
          aria-labelledby="login-error-title"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 text-red-800 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-red-700"
        >
          <h3 id="login-error-title" className="font-semibold">
            {error.kind === "credentials"
              ? "Data masuk belum sesuai"
              : "Tidak dapat masuk"}
          </h3>
          <p className="mt-1">{error.message}</p>
          {error.kind === "credentials" ? (
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              <li>
                <a
                  href="#login-email"
                  className="inline-flex min-h-11 items-center py-2 font-medium underline underline-offset-2 hover:text-red-950"
                >
                  Periksa email
                </a>
              </li>
              <li>
                <a
                  href="#login-password"
                  className="inline-flex min-h-11 items-center py-2 font-medium underline underline-offset-2 hover:text-red-950"
                >
                  Periksa kata sandi
                </a>
              </li>
            </ul>
          ) : null}
        </div>
      ) : null}

      <div className="space-y-2">
        <label
          htmlFor="login-email"
          className="block text-sm font-medium text-slate-800"
        >
          Alamat email
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck="false"
          required
          aria-invalid={error?.kind === "credentials" ? "true" : undefined}
          aria-describedby={
            error?.kind === "credentials" ? "credential-pair-error" : undefined
          }
          className={fieldClassName}
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="login-password"
          className="block text-sm font-medium text-slate-800"
        >
          Kata sandi
        </label>
        <div className="relative">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            aria-invalid={error?.kind === "credentials" ? "true" : undefined}
            aria-describedby={
              error?.kind === "credentials" ? "credential-pair-error" : undefined
            }
            className={`${fieldClassName} pr-14`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            aria-pressed={showPassword}
            className="absolute right-1 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-lg text-slate-700 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-800"
          >
            {showPassword ? (
              <IoEyeOffOutline className="size-5" aria-hidden="true" />
            ) : (
              <IoEyeOutline className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {error?.kind === "credentials" ? (
        <p
          id="credential-pair-error"
          className="-mt-2 text-sm leading-5 text-red-800"
        >
          Periksa kembali alamat email dan kata sandi.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="cta-button inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-lg px-5 py-3 text-base font-semibold disabled:cursor-wait"
      >
        {isPending ? "Memeriksa akun…" : "Masuk ke dashboard"}
      </button>
    </form>
  );
}
