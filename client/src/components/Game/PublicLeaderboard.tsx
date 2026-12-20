"use client";

import { useEffect, useState } from "react";
import { Locale, localeTags } from "@/lib/i18n";

type LeaderboardScore = {
  name: string;
  score: number;
  createdAt: string;
};

type PublicLeaderboardLabels = {
  leaderboard: string;
  top: string;
  loadingScores: string;
  noScores: string;
};

export const PublicLeaderboard = ({
  refreshKey = 0,
  labels,
  locale,
}: {
  refreshKey?: number;
  labels: PublicLeaderboardLabels;
  locale: Locale;
}) => {
  const [scores, setScores] = useState<LeaderboardScore[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadLeaderboard = async () => {
      setIsLoading(true);
      const response = await fetch("/api/game/leaderboard", {
        cache: "no-store",
      });
      const data = (await response.json()) as {
        leaderboard?: LeaderboardScore[];
      };

      if (isMounted) {
        setScores(data.leaderboard || []);
        setIsLoading(false);
      }
    };

    loadLeaderboard().catch(() => {
      if (isMounted) {
        setScores([]);
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [refreshKey]);

  return (
    <section className="rounded-lg border border-[#ead7b7] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-xl font-black text-[#211713]">
          {labels.leaderboard}
        </h2>
        <span className="text-xs font-bold uppercase text-[#b91c1c]">
          {labels.top}
        </span>
      </div>

      {isLoading ? (
        <p className="text-sm text-[#6f5a4d]">{labels.loadingScores}</p>
      ) : scores.length === 0 ? (
        <p className="text-sm text-[#6f5a4d]">{labels.noScores}</p>
      ) : (
        <ol className="space-y-3">
          {scores.map((item, index) => (
            <li
              key={`${item.name}-${item.score}-${item.createdAt}`}
              className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 rounded-md bg-[#fff7ed] px-3 py-3"
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full font-black text-[#211713] ${
                  ["bg-[#f6c453]", "bg-[#d9d4cc]", "bg-[#dda06a]"][index] ||
                  "bg-white"
                }`}
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="truncate font-bold text-[#211713]">{item.name}</p>
                <p className="text-xs text-[#7a6558]">
                  {new Date(item.createdAt).toLocaleDateString(localeTags[locale])}
                </p>
              </div>
              <span className="font-black text-[#211713]">{item.score}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
};
