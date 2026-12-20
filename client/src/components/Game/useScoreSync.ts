"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ScoreErrorCode } from "@/lib/gameErrors";
import {
  countSubmits,
  Player,
  queueScore,
  readPending,
  removePending,
  setSubmits,
} from "./playerStore";

export type SaveState =
  | { status: "none" | "saving" }
  | { status: "saved"; rank: number | null }
  // "failed" stays in local storage and is retried; "rejected" does not.
  | { status: "failed" | "rejected"; errors: string[] };

type ScoreResponse = {
  rank?: number | null;
  submissionCount?: number;
  errors?: (ScoreErrorCode | string)[];
};

// Sends submitted scores from local storage to the shared leaderboard.
export const useScoreSync = (submitsPerWeek: number, onSaved: () => void) => {
  const [saveState, setSaveState] = useState<SaveState>({ status: "none" });
  const latestId = useRef("");
  const isSending = useRef(false);
  const onSavedRef = useRef(onSaved);

  useEffect(() => {
    onSavedRef.current = onSaved;
  }, [onSaved]);

  const sendPending = useCallback(async () => {
    if (isSending.current) {
      return;
    }

    isSending.current = true;

    for (
      let queue = readPending();
      queue.length > 0;
      queue = readPending()
    ) {
      const { id, name, phone, score, durationMs } = queue[0];
      const report = (state: SaveState) => {
        if (id === latestId.current) {
          setSaveState(state);
        }
      };
      let status = 0;
      let data: ScoreResponse = {};

      try {
        const response = await fetch("/api/game/scores", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, phone, score, durationMs }),
        });
        status = response.status;
        data = await response.json();
      } catch {
        // Offline or a server error page. Handled by the status below.
      }

      if (status === 200) {
        const waiting = readPending().filter((item) => item.phone === phone);
        const accepted = countSubmits(phone) - waiting.length + 1;
        removePending(id);
        // The server also knows about submits from other devices.
        setSubmits(phone, data.submissionCount ?? accepted);
        report({
          status: "saved",
          rank: data.rank ?? null,
        });
        onSavedRef.current();
      } else if (status === 400) {
        removePending(id);

        if (data.errors?.includes("submissionLimit")) {
          setSubmits(phone, submitsPerWeek);
        }

        report({ status: "rejected", errors: data.errors || [] });
      } else {
        // Keep everything stored and stop; the rest would fail as well.
        setSaveState((current) =>
          current.status === "saving"
            ? { status: "failed", errors: data.errors || [] }
            : current
        );
        break;
      }
    }

    isSending.current = false;
  }, [submitsPerWeek]);

  // Pick up scores that could not be sent last time.
  useEffect(() => {
    sendPending();
    window.addEventListener("online", sendPending);

    return () => window.removeEventListener("online", sendPending);
  }, [sendPending]);

  const submitScore = (player: Player, score: number, durationMs: number) => {
    latestId.current = queueScore(player, score, durationMs);
    setSaveState({ status: "saving" });
    sendPending();
  };

  // A new round starts unsubmitted. Earlier scores keep sending.
  const resetSaveState = useCallback(() => {
    latestId.current = "";
    setSaveState({ status: "none" });
  }, []);

  const retry = () => {
    setSaveState({ status: "saving" });
    sendPending();
  };

  return { saveState, submitScore, resetSaveState, retry };
};
