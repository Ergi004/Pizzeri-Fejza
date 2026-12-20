import "server-only";
import type { GameScore, GameSettings } from "./types";
import type { ScoreErrorCode } from "@/lib/gameErrors";
import {
  canonicalPhone,
  getGameWeek,
  isValidName,
  isValidPhone,
} from "@/lib/gamePlayer";
import { hashPhone } from "./crypto";

export type ScoreSubmission = {
  name: string;
  phone: string;
  score: number;
  durationMs: number;
};

export const validateScoreSubmission = (
  body: unknown,
  settings: GameSettings,
  existingScores: GameScore[]
) => {
  const errorCodes = new Set<ScoreErrorCode>();

  if (!body || typeof body !== "object") {
    return { errors: ["saveFailed"] satisfies ScoreErrorCode[], value: null };
  }

  const input = body as Partial<ScoreSubmission>;
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const phone = typeof input.phone === "string" ? input.phone.trim() : "";
  const normalizedPhone = canonicalPhone(phone);
  const score = Number(input.score);
  const durationMs = Number(input.durationMs);

  if (!isValidName(name)) {
    errorCodes.add("invalidName");
  }

  if (!isValidPhone(phone)) {
    errorCodes.add("invalidPhone");
  }

  if (!Number.isInteger(score) || score < 0) {
    errorCodes.add("invalidScore");
  }

  if (score > settings.maxScore) {
    errorCodes.add("invalidScore");
  }

  if (!Number.isFinite(durationMs) || durationMs < settings.minGameDurationMs) {
    errorCodes.add("invalidDuration");
  }

  if (
    settings.maxGameDurationMs &&
    Number.isFinite(durationMs) &&
    durationMs > settings.maxGameDurationMs
  ) {
    errorCodes.add("invalidDuration");
  }

  if (Number.isInteger(score) && score % 5 !== 0) {
    errorCodes.add("invalidScore");
  }

  const phoneHash = hashPhone(normalizedPhone);
  // Older scores may be stored under the +355 form of the same number.
  const knownHashes = [
    phoneHash,
    hashPhone(normalizedPhone.replace(/^0/, "+355")),
  ];
  const existingScore = existingScores.find((item) =>
    knownHashes.includes(item.phoneHash)
  );
  const submissionWeek = getGameWeek();
  const phoneSubmissionCount =
    existingScore?.submissionWeek === submissionWeek
      ? existingScore.submissionCount || 0
      : 0;

  if (phoneSubmissionCount >= settings.maxSubmissionsPerPhone) {
    errorCodes.add("submissionLimit");
  }

  const errors = Array.from(errorCodes);

  if (errors.length > 0) {
    return { errors, value: null };
  }

  return {
    errors,
    value: {
      name,
      phone: normalizedPhone,
      score,
      durationMs,
      phoneHash,
      existingScore,
      phoneSubmissionCount,
      submissionWeek,
    },
  };
};
