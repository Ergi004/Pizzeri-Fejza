"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { AdminDictionary } from "@/lib/adminI18n";
import type { Locale } from "@/lib/i18n";
import {
  formatOpeningHours,
  getDayNames,
  type DaySchedule,
  type OpeningHours,
} from "@/lib/openingHours";

type Status =
  | { type: "loading" }
  | { type: "loadError" }
  | { type: "ready" }
  | { type: "saving" }
  | { type: "saved" }
  | { type: "saveError" };

const timeInputClass =
  "w-full rounded-md border border-[#d8c3a2] bg-white px-3 py-2 font-bold text-[#211713] disabled:bg-[#f5efe6] disabled:text-[#a89585]";

const sameDays = (a: DaySchedule[], b: DaySchedule[]) =>
  JSON.stringify(a) === JSON.stringify(b);

export const OpeningHoursAdmin = ({
  locale,
  t,
}: {
  locale: Locale;
  t: AdminDictionary;
}) => {
  const router = useRouter();
  const [saved, setSaved] = useState<OpeningHours | null>(null);
  const [days, setDays] = useState<DaySchedule[]>([]);
  const [status, setStatus] = useState<Status>({ type: "loading" });
  const dayNames = getDayNames(locale);

  useEffect(() => {
    let active = true;

    fetch("/api/admin/site/opening-hours", { cache: "no-store" })
      .then(async (response) => {
        if (response.status === 401) {
          router.push("/admin/login");
          return;
        }

        if (!response.ok) {
          throw new Error("load failed");
        }

        const { hours } = (await response.json()) as { hours: OpeningHours };

        if (active) {
          setSaved(hours);
          setDays(hours.days);
          setStatus({ type: "ready" });
        }
      })
      .catch(() => active && setStatus({ type: "loadError" }));

    return () => {
      active = false;
    };
  }, [router]);

  const updateDay = (index: number, changes: Partial<DaySchedule>) => {
    setDays((current) =>
      current.map((day, dayIndex) =>
        dayIndex === index ? { ...day, ...changes } : day
      )
    );
    setStatus({ type: "ready" });
  };

  const hasInvalidDay = days.some((day) => !day.closed && day.opens === day.closes);
  const isDirty = saved !== null && !sameDays(saved.days, days);
  const isSaving = status.type === "saving";

  const save = async () => {
    setStatus({ type: "saving" });

    const response = await fetch("/api/admin/site/opening-hours", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ days }),
    }).catch(() => null);

    if (response?.status === 401) {
      router.push("/admin/login");
      return;
    }

    if (!response?.ok) {
      setStatus({ type: "saveError" });
      return;
    }

    const { hours } = (await response.json()) as { hours: OpeningHours };
    setSaved(hours);
    setDays(hours.days);
    setStatus({ type: "saved" });
  };

  return (
    <section className="overflow-hidden rounded-lg border border-[#ead7b7] bg-white shadow-sm">
      <div className="border-b border-[#ead7b7] p-5">
        <h2 className="text-xl font-black text-[#211713]">{t.hoursTitle}</h2>
        <p className="mt-1 text-sm text-[#6f5a4d]">{t.hoursText}</p>
      </div>

      {status.type === "loading" && (
        <p className="p-5 text-sm font-bold text-[#6f5a4d]">{t.loading}</p>
      )}

      {status.type === "loadError" && (
        <p className="p-5 text-sm font-bold text-[#b91c1c]">{t.hoursLoadError}</p>
      )}

      {saved && (
        <>
          <ul className="divide-y divide-[#ead7b7]">
            {days.map((day, index) => {
              const isOvernight =
                !day.closed && day.opens !== day.closes && day.closes < day.opens;
              const isInvalid = !day.closed && day.opens === day.closes;

              return (
                <li
                  key={dayNames[index]}
                  className="grid items-center gap-3 px-5 py-4 sm:grid-cols-[9rem_auto_1fr]"
                >
                  <p className="font-black text-[#211713]">{dayNames[index]}</p>

                  <div
                    role="group"
                    aria-label={dayNames[index]}
                    className="inline-flex w-fit rounded-full border border-[#d8c3a2] p-1"
                  >
                    {[false, true].map((closed) => (
                      <button
                        key={String(closed)}
                        type="button"
                        aria-pressed={day.closed === closed}
                        disabled={isSaving}
                        onClick={() => updateDay(index, { closed })}
                        className={`rounded-full px-4 py-1.5 text-xs font-black uppercase transition ${
                          day.closed === closed
                            ? closed
                              ? "bg-[#211713] text-white"
                              : "bg-[#15803d] text-white"
                            : "text-[#7a6558] hover:text-[#211713]"
                        }`}
                      >
                        {closed ? t.closedDay : t.openDay}
                      </button>
                    ))}
                  </div>

                  <div>
                    <div className="grid max-w-sm grid-cols-2 gap-3">
                      <label className="text-xs font-black uppercase text-[#7a6558]">
                        {t.opensAt}
                        <input
                          type="time"
                          step={300}
                          value={day.opens}
                          disabled={day.closed || isSaving}
                          onChange={(event) =>
                            event.target.value &&
                            updateDay(index, { opens: event.target.value })
                          }
                          className={`mt-1 ${timeInputClass}`}
                        />
                      </label>
                      <label className="text-xs font-black uppercase text-[#7a6558]">
                        {t.closesAt}
                        <input
                          type="time"
                          step={300}
                          value={day.closes}
                          disabled={day.closed || isSaving}
                          onChange={(event) =>
                            event.target.value &&
                            updateDay(index, { closes: event.target.value })
                          }
                          className={`mt-1 ${timeInputClass}`}
                        />
                      </label>
                    </div>
                    {isInvalid && (
                      <p className="mt-2 text-xs font-bold text-[#b91c1c]">
                        {t.sameTimeError}
                      </p>
                    )}
                    {isOvernight && (
                      <p className="mt-2 text-xs font-bold text-[#7a6558]">
                        {t.overnight}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-[#ead7b7] bg-[#fff7ed] p-5">
            <p className="text-xs font-black uppercase text-[#7a6558]">{t.preview}</p>
            <p className="mt-1 font-bold text-[#211713]">
              {formatOpeningHours({ days }, locale)}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={!isDirty || hasInvalidDay || isSaving}
                onClick={save}
                className="rounded-full bg-[#b91c1c] px-5 py-3 text-sm font-black uppercase text-white transition hover:bg-[#991b1b] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaving ? t.working : t.saveHours}
              </button>
              {isDirty && !isSaving && (
                <button
                  type="button"
                  onClick={() => {
                    setDays(saved.days);
                    setStatus({ type: "ready" });
                  }}
                  className="rounded-full border border-[#d8c3a2] px-5 py-3 text-sm font-black uppercase text-[#211713] transition hover:border-[#b91c1c]"
                >
                  {t.discardChanges}
                </button>
              )}
              <p
                aria-live="polite"
                className={`text-sm font-bold ${
                  status.type === "saveError" ? "text-[#b91c1c]" : "text-[#6f5a4d]"
                }`}
              >
                {status.type === "saved" && t.hoursSaved}
                {status.type === "saveError" && t.hoursError}
                {status.type !== "saved" &&
                  status.type !== "saveError" &&
                  isDirty &&
                  t.unsavedChanges}
              </p>
            </div>
          </div>
        </>
      )}
    </section>
  );
};
