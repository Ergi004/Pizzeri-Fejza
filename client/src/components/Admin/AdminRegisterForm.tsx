"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  isValidEmail,
  isValidPassword,
  maxPasswordLength,
  normalizeEmail,
  type RegisterErrorCode,
} from "@/lib/adminAccount";
import type { Locale } from "@/lib/i18n";
import { AdminLanguageSwitcher, useAdminLocale } from "./AdminLanguage";

const inputClass =
  "mt-2 w-full rounded-md border border-[#d8c3a2] px-3 py-3 text-base text-[#211713] outline-none focus:border-[#b91c1c]";

export const AdminRegisterForm = ({
  initialLocale,
}: {
  initialLocale: Locale;
}) => {
  const router = useRouter();
  const { locale, setLocale, t } = useAdminLocale(initialLocale);
  const [values, setValues] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState<RegisterErrorCode | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fields = [
    { key: "email", label: t.email, type: "email", autoComplete: "email" },
    {
      key: "password",
      label: t.password,
      hint: t.passwordHint,
      type: "password",
      autoComplete: "new-password",
    },
    {
      key: "confirmPassword",
      label: t.confirmPassword,
      type: "password",
      autoComplete: "new-password",
    },
  ] as const;

  const findError = (): RegisterErrorCode | null => {
    if (!isValidEmail(normalizeEmail(values.email))) {
      return "invalidEmail";
    }

    if (!isValidPassword(values.password)) {
      return "passwordLength";
    }

    return values.password === values.confirmPassword
      ? null
      : "passwordMismatch";
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formError = findError();
    setError(formError);

    if (formError) {
      return;
    }

    setIsLoading(true);

    const { email, password } = values;
    const response = await fetch("/api/admin/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }).catch(() => null);

    if (!response?.ok) {
      const data = await response?.json().catch(() => null);
      const serverError = data?.error as RegisterErrorCode | undefined;

      setError(
        serverError && serverError in t.registerErrors
          ? serverError
          : "registerFailed"
      );
      setIsLoading(false);
      return;
    }

    // The response already signed this admin in.
    router.replace("/admin/game");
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
      <h1 className="text-2xl font-black text-[#211713]">{t.registerTitle}</h1>
      <p className="mt-2 text-sm text-[#6f5a4d]">{t.registerText}</p>

      <div className="mt-6 space-y-4">
        {fields.map((field) => (
          <label key={field.key} className="block">
            <span className="text-sm font-bold text-[#211713]">
              {field.label}
            </span>
            <input
              value={values[field.key]}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  [field.key]: event.target.value,
                }))
              }
              className={inputClass}
              name={field.key}
              type={field.type}
              autoComplete={field.autoComplete}
              maxLength={field.type === "password" ? maxPasswordLength : 254}
              required
            />
            {"hint" in field && (
              <span className="mt-1 block text-sm text-[#6f5a4d]">
                {field.hint}
              </span>
            )}
          </label>
        ))}
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm font-bold text-[#b91c1c]">
          {t.registerErrors[error]}
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="mt-6 w-full rounded-full bg-[#b91c1c] px-5 py-3 text-sm font-black uppercase text-white transition hover:bg-[#991b1b] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? t.registering : t.register}
      </button>
      <p className="mt-5 text-center text-sm text-[#6f5a4d]">
        {t.haveAccount}{" "}
        <Link
          href="/admin/login"
          className="font-black text-[#b91c1c] underline underline-offset-4"
        >
          {t.signIn}
        </Link>
      </p>
    </form>
  );
};
