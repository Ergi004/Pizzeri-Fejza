"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { AdminLanguageSwitcher, useAdminLocale } from "./AdminLanguage";

export const AdminLoginForm = ({
  initialLocale,
}: {
  initialLocale: Locale;
}) => {
  const router = useRouter();
  const { locale, setLocale, t } = useAdminLocale(initialLocale);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<"invalidLogin" | "loginFailed" | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    }).catch(() => null);

    setIsLoading(false);

    if (!response?.ok) {
      setError(response?.status === 401 ? "invalidLogin" : "loginFailed");
      return;
    }

    router.push("/admin/game");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md rounded-lg border border-[#ead7b7] bg-white p-6 shadow-sm"
    >
      <div className="mb-5 flex justify-end">
        <AdminLanguageSwitcher
          locale={locale}
          label={t.language}
          onChange={setLocale}
        />
      </div>
      <h1 className="text-2xl font-black text-[#211713]">{t.loginTitle}</h1>
      <p className="mt-2 text-sm text-[#6f5a4d]">
        {t.loginText}
      </p>

      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="text-sm font-bold text-[#211713]">{t.email}</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-md border border-[#d8c3a2] px-3 py-3 text-[#211713] outline-none focus:border-[#b91c1c]"
            type="email"
            autoComplete="email"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-bold text-[#211713]">{t.password}</span>
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 w-full rounded-md border border-[#d8c3a2] px-3 py-3 text-[#211713] outline-none focus:border-[#b91c1c]"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
      </div>

      {error && <p className="mt-4 text-sm font-bold text-[#b91c1c]">{t[error]}</p>}

      <button
        type="submit"
        disabled={isLoading}
        className="mt-6 w-full rounded-full bg-[#b91c1c] px-5 py-3 text-sm font-black uppercase text-white transition hover:bg-[#991b1b] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? t.signingIn : t.signIn}
      </button>
      <p className="mt-5 text-center text-sm text-[#6f5a4d]">
        {t.noAccount}{" "}
        <Link
          href="/admin/register"
          className="font-black text-[#b91c1c] underline underline-offset-4"
        >
          {t.register}
        </Link>
      </p>
    </form>
  );
};
