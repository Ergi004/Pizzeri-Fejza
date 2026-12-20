"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Locale, localeTags } from "@/lib/i18n";
import { AdminLanguageSwitcher, useAdminLocale } from "./AdminLanguage";
import { OpeningHoursAdmin } from "./OpeningHoursAdmin";

type AdminSettings = {
  gameOnline: boolean;
  competitionTitle?: string;
  updatedAt?: string;
  lastResetAt?: string;
};

type AdminScore = {
  id: string;
  rank: number;
  name: string;
  phone: string;
  score: number;
  submissionCount?: number;
  createdAt: string;
  ipAddress: string;
  userAgent: string;
  suspicious: boolean;
  suspiciousReasons: string[];
  prizeStatus?: "pending" | "contacted" | "given";
  contactedAt?: string | null;
  prizeGivenAt?: string | null;
};

type ScoreArchive = {
  file: string;
  archivedAt: string;
  scoreCount: number;
  topScores: {
    rank: number;
    name: string;
    score: number;
    createdAt: string;
  }[];
};

type ConfirmAction =
  | {
      type: "delete";
      id: string;
      name: string;
    }
  | {
      type: "reset";
    };

type AdminError =
  | "loadError"
  | "settingsError"
  | "prizeError"
  | "deleteError"
  | "resetError";

export const GameAdminPanel = ({
  initialLocale,
}: {
  initialLocale: Locale;
}) => {
  const router = useRouter();
  const { locale, setLocale, t } = useAdminLocale(initialLocale);
  const [settings, setSettings] = useState<AdminSettings | null>(null);
  const [scores, setScores] = useState<AdminScore[]>([]);
  const [archives, setArchives] = useState<ScoreArchive[]>([]);
  const [error, setError] = useState<AdminError | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isWorking, setIsWorking] = useState(false);
  const [confirmAction, setConfirmAction] = useState<ConfirmAction | null>(null);

  const loadAdminData = useCallback(async () => {
    setError(null);
    setIsLoading(true);

    const [settingsResponse, scoresResponse, archivesResponse] = await Promise.all([
      fetch("/api/admin/game/settings", { cache: "no-store" }),
      fetch("/api/admin/game/scores", { cache: "no-store" }),
      fetch("/api/admin/game/archives", { cache: "no-store" }),
    ]);

    if (
      settingsResponse.status === 401 ||
      scoresResponse.status === 401 ||
      archivesResponse.status === 401
    ) {
      router.push("/admin/login");
      return;
    }

    if (!settingsResponse.ok || !scoresResponse.ok || !archivesResponse.ok) {
      setError("loadError");
      setIsLoading(false);
      return;
    }

    const settingsData = await settingsResponse.json();
    const scoresData = await scoresResponse.json();
    const archivesData = await archivesResponse.json();

    setSettings(settingsData.settings);
    setScores(scoresData.scores || []);
    setArchives(archivesData.archives || []);
    setIsLoading(false);
  }, [router]);

  useEffect(() => {
    loadAdminData().catch(() => {
      setError("loadError");
      setIsLoading(false);
    });
  }, [loadAdminData]);

  const sendRequest = async (url: string, init: RequestInit) => {
    setError(null);
    setIsWorking(true);

    try {
      return await fetch(url, init);
    } catch {
      return null;
    } finally {
      setIsWorking(false);
    }
  };

  const toggleGameOnline = async () => {
    if (!settings) {
      return;
    }

    const response = await sendRequest("/api/admin/game/settings", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ gameOnline: !settings.gameOnline }),
    });

    if (!response?.ok) {
      setError("settingsError");
      return;
    }

    const data = await response.json();
    setSettings(data.settings);
  };

  const updatePrizeStatus = async (
    id: string,
    prizeStatus: "pending" | "contacted" | "given"
  ) => {
    const response = await sendRequest(`/api/admin/game/scores/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prizeStatus }),
    });

    if (!response?.ok) {
      setError("prizeError");
      return;
    }

    await loadAdminData().catch(() => {
      setError("loadError");
      setIsLoading(false);
    });
  };

  const deleteScore = async (id: string) => {
    const response = await sendRequest(`/api/admin/game/scores/${id}`, {
      method: "DELETE",
    });

    if (!response?.ok) {
      setError("deleteError");
      return;
    }

    setScores((current) => current.filter((score) => score.id !== id));
  };

  const resetLeaderboard = async () => {
    const response = await sendRequest("/api/admin/game/reset", {
      method: "POST",
    });

    if (!response?.ok) {
      setError("resetError");
      return;
    }

    await loadAdminData().catch(() => {
      setError("loadError");
      setIsLoading(false);
    });
  };

  const runConfirmedAction = async () => {
    if (!confirmAction) {
      return;
    }

    const action = confirmAction;
    setConfirmAction(null);

    if (action.type === "delete") {
      await deleteScore(action.id);
    } else {
      await resetLeaderboard();
    }
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  if (isLoading) {
    return (
      <div className="rounded-lg border border-[#ead7b7] bg-white p-6 shadow-sm">
        <p className="font-bold text-[#6f5a4d]">{t.loading}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {confirmAction && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 px-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-lg border border-[#ead7b7] bg-white p-5 text-[#211713] shadow-2xl"
          >
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#b91c1c]">
              {t.confirmAction}
            </p>
            <h2 className="mt-2 text-2xl font-black">
              {confirmAction.type === "delete"
                ? t.deleteTitle
                : t.resetTitle}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#6f5a4d]">
              {confirmAction.type === "delete"
                ? t.deleteText(confirmAction.name)
                : t.resetText}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={isWorking}
                onClick={() => setConfirmAction(null)}
                className="rounded-full border border-[#d8c3a2] px-5 py-3 text-sm font-black uppercase text-[#211713] transition hover:border-[#b91c1c] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                disabled={isWorking}
                onClick={runConfirmedAction}
                className="rounded-full bg-[#b91c1c] px-5 py-3 text-sm font-black uppercase text-white transition hover:bg-[#991b1b] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isWorking ? t.working : t.confirm}
              </button>
            </div>
          </div>
        </div>
      )}

      <section className="rounded-lg border border-[#ead7b7] bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-[#211713]">
              {t.title}
            </h1>
            <p className="mt-1 text-sm text-[#6f5a4d]">
              {t.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <AdminLanguageSwitcher
              locale={locale}
              label={t.language}
              onChange={setLocale}
            />
            <button
              type="button"
              onClick={logout}
              className="rounded-full border border-[#d8c3a2] px-4 py-2 text-sm font-black text-[#211713] transition hover:border-[#b91c1c]"
            >
              {t.logout}
            </button>
          </div>
        </div>

        {error && <p className="mt-4 text-sm font-bold text-[#b91c1c]">{t[error]}</p>}

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-md bg-[#fff7ed] p-4">
            <p className="text-xs font-black uppercase text-[#7a6558]">
              {t.gameStatus}
            </p>
            <p className="mt-1 text-xl font-black text-[#211713]">
              {settings?.gameOnline ? t.online : t.offline}
            </p>
          </div>
          <div className="rounded-md bg-[#fff7ed] p-4">
            <p className="text-xs font-black uppercase text-[#7a6558]">
              {t.scores}
            </p>
            <p className="mt-1 text-xl font-black text-[#211713]">
              {scores.length}
            </p>
          </div>
          <div className="rounded-md bg-[#fff7ed] p-4">
            <p className="text-xs font-black uppercase text-[#7a6558]">
              {t.lastReset}
            </p>
            <p className="mt-1 text-sm font-bold text-[#211713]">
              {settings?.lastResetAt
                ? new Date(settings.lastResetAt).toLocaleString(localeTags[locale])
                : t.never}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            disabled={isWorking}
            onClick={toggleGameOnline}
            className={`rounded-full px-5 py-3 text-sm font-black uppercase text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${
              settings?.gameOnline
                ? "bg-[#b91c1c] hover:bg-[#991b1b]"
                : "bg-[#15803d] hover:bg-[#166534]"
            }`}
          >
            {settings?.gameOnline ? t.switchOffline : t.switchOnline}
          </button>
          <button
            type="button"
            disabled={isWorking || scores.length === 0}
            onClick={() => setConfirmAction({ type: "reset" })}
            className="rounded-full bg-[#211713] px-5 py-3 text-sm font-black uppercase text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
          >
            {t.resetLeaderboard}
          </button>
        </div>
      </section>

      <OpeningHoursAdmin locale={locale} t={t} />

      <section className="overflow-hidden rounded-lg border border-[#ead7b7] bg-white shadow-sm">
        <div className="border-b border-[#ead7b7] p-5">
          <h2 className="text-xl font-black text-[#211713]">
            {t.fullLeaderboard}
          </h2>
          <p className="mt-1 text-sm text-[#6f5a4d]">
            {t.privacyNote}
          </p>
        </div>

        {scores.length === 0 ? (
          <p className="p-5 text-sm font-bold text-[#6f5a4d]">
            {t.noScores}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-[980px] w-full text-left text-sm">
              <thead className="bg-[#fff7ed] text-xs uppercase text-[#7a6558]">
                <tr>
                  <th className="px-4 py-3">{t.rank}</th>
                  <th className="px-4 py-3">{t.player}</th>
                  <th className="px-4 py-3">{t.phone}</th>
                  <th className="px-4 py-3">{t.score}</th>
                  <th className="px-4 py-3">{t.saves}</th>
                  <th className="px-4 py-3">{t.date}</th>
                  <th className="px-4 py-3">{t.suspicious}</th>
                  <th className="px-4 py-3">{t.prize}</th>
                  <th className="px-4 py-3">{t.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ead7b7]">
                {scores.map((score) => (
                  <tr key={score.id} className="align-top">
                    <td className="px-4 py-4 font-black text-[#b91c1c]">
                      #{score.rank}
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-black text-[#211713]">{score.name}</p>
                      <p className="mt-1 max-w-[18rem] break-words text-xs text-[#7a6558]">
                        {score.userAgent}
                      </p>
                    </td>
                    <td className="px-4 py-4 font-bold text-[#211713]">
                      {t.serverText[score.phone] || score.phone || t.unavailable}
                    </td>
                    <td className="px-4 py-4 font-black text-[#211713]">
                      {score.score}
                    </td>
                    <td className="px-4 py-4 font-bold text-[#211713]">
                      {score.submissionCount || 1}
                    </td>
                    <td className="px-4 py-4 text-[#6f5a4d]">
                      <p>{new Date(score.createdAt).toLocaleString(localeTags[locale])}</p>
                      <p className="mt-1 text-xs">IP: {score.ipAddress}</p>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-black ${
                          score.suspicious
                            ? "bg-[#b91c1c] text-white"
                            : "bg-[#dcfce7] text-[#166534]"
                        }`}
                      >
                        {score.suspicious ? t.yes : t.no}
                      </span>
                      {score.suspiciousReasons.length > 0 && (
                        <p className="mt-2 text-xs text-[#7a6558]">
                          {score.suspiciousReasons
                            .map((reason) => t.serverText[reason] || reason)
                            .join(", ")}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <select
                        value={score.prizeStatus || "pending"}
                        disabled={isWorking}
                        onChange={(event) =>
                          updatePrizeStatus(
                            score.id,
                            event.target.value as "pending" | "contacted" | "given"
                          )
                        }
                        className="rounded-md border border-[#d8c3a2] bg-white px-3 py-2 font-bold text-[#211713]"
                      >
                        <option value="pending">{t.pending}</option>
                        <option value="contacted">{t.contacted}</option>
                        <option value="given">{t.given}</option>
                      </select>
                      {score.contactedAt && (
                        <p className="mt-2 text-xs text-[#7a6558]">
                          {t.contacted}:{" "}
                          {new Date(score.contactedAt).toLocaleString(localeTags[locale])}
                        </p>
                      )}
                      {score.prizeGivenAt && (
                        <p className="mt-1 text-xs text-[#7a6558]">
                          {t.givenAt}:{" "}
                          {new Date(score.prizeGivenAt).toLocaleString(localeTags[locale])}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <button
                        type="button"
                        disabled={isWorking}
                        onClick={() =>
                          setConfirmAction({
                            type: "delete",
                            id: score.id,
                            name: score.name,
                          })
                        }
                        className="rounded-full bg-[#b91c1c] px-4 py-2 text-xs font-black uppercase text-white transition hover:bg-[#991b1b] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {t.delete}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="overflow-hidden rounded-lg border border-[#ead7b7] bg-white shadow-sm">
        <div className="border-b border-[#ead7b7] p-5">
          <h2 className="text-xl font-black text-[#211713]">
            {t.archivesTitle}
          </h2>
          <p className="mt-1 text-sm text-[#6f5a4d]">
            {t.archivesText}
          </p>
        </div>

        {archives.length === 0 ? (
          <p className="p-5 text-sm font-bold text-[#6f5a4d]">
            {t.noArchives}
          </p>
        ) : (
          <div className="divide-y divide-[#ead7b7]">
            {archives.map((archive) => (
              <div key={archive.file} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-black text-[#211713]">{archive.file}</p>
                    <p className="mt-1 text-sm text-[#6f5a4d]">
                      {t.scoreCount(archive.scoreCount)}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#fff7ed] px-4 py-2 text-xs font-black uppercase text-[#7a6558]">
                    {t.archived}
                  </span>
                </div>

                {archive.topScores.length > 0 && (
                  <ol className="mt-4 grid gap-2 sm:grid-cols-3">
                    {archive.topScores.map((score) => (
                      <li
                        key={`${archive.file}-${score.rank}`}
                        className="rounded-md bg-[#fff7ed] p-3"
                      >
                        <p className="text-xs font-black uppercase text-[#b91c1c]">
                          #{score.rank}
                        </p>
                        <p className="mt-1 truncate font-black text-[#211713]">
                          {score.name}
                        </p>
                        <p className="text-sm font-bold text-[#6f5a4d]">
                          {score.score} {t.points}
                        </p>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
