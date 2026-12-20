import { withDbErrors } from "@/server/game/apiErrors";
import { encryptPhone } from "@/server/game/crypto";
import {
  publicScore,
  readGameSettings,
  readScores,
  sortScores,
  upsertScore,
} from "@/server/game/storage";
import type { ScoreErrorCode } from "@/lib/gameErrors";
import type { GameScore } from "@/server/game/types";
import { validateScoreSubmission } from "@/server/game/validation";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const getIpAddress = (request: NextRequest) =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
  request.headers.get("x-real-ip") ||
  "unknown";

export const POST = withDbErrors("POST game/scores", async (request: NextRequest) => {
  const settings = await readGameSettings();

  if (!settings.gameOnline) {
    return NextResponse.json(
      { errors: ["offline"] satisfies ScoreErrorCode[] },
      { status: 403 }
    );
  }

  const scores = await readScores();
  const body = await request.json().catch(() => null);
  const result = validateScoreSubmission(body, settings, scores);

  if (!result.value) {
    return NextResponse.json({ errors: result.errors }, { status: 400 });
  }

  const suspiciousReasons: string[] = [];
  const scorePerSecond = result.value.score / (result.value.durationMs / 1000);

  if (result.value.score > settings.maxScore * 0.9) {
    suspiciousReasons.push("Very high score");
  }

  if (
    settings.suspiciousScorePerSecond &&
    scorePerSecond > settings.suspiciousScorePerSecond
  ) {
    suspiciousReasons.push("High score rate");
  }

  if (result.value.durationMs < 59000 && result.value.score > settings.maxScore * 0.5) {
    suspiciousReasons.push("High score before full game duration");
  }

  const now = new Date().toISOString();
  const existingScore = result.value.existingScore;
  const submissionCount = result.value.phoneSubmissionCount + 1;
  const nextScore: GameScore = existingScore
    ? {
        ...existingScore,
        name: result.value.name,
        score: Math.max(existingScore.score, result.value.score),
        phoneEncrypted: existingScore.phoneEncrypted || encryptPhone(result.value.phone),
        ipAddress: getIpAddress(request),
        userAgent: request.headers.get("user-agent") || "unknown",
        durationMs: result.value.durationMs,
        submissionCount,
        submissionWeek: result.value.submissionWeek,
        updatedAt: now,
        suspicious: existingScore.suspicious || suspiciousReasons.length > 0,
        suspiciousReasons: Array.from(
          new Set([...existingScore.suspiciousReasons, ...suspiciousReasons])
        ),
      }
    : {
        id: crypto.randomUUID(),
        name: result.value.name,
        score: result.value.score,
        phoneEncrypted: encryptPhone(result.value.phone),
        phoneHash: result.value.phoneHash,
        createdAt: now,
        ipAddress: getIpAddress(request),
        userAgent: request.headers.get("user-agent") || "unknown",
        durationMs: result.value.durationMs,
        submissionCount,
        submissionWeek: result.value.submissionWeek,
        suspicious: suspiciousReasons.length > 0,
        suspiciousReasons,
      };

  const nextScores = sortScores(
    existingScore
      ? scores.map((score) => (score.id === existingScore.id ? nextScore : score))
      : [...scores, nextScore]
  );
  await upsertScore(nextScore);

  const rank =
    nextScores.findIndex((score) => score.id === nextScore.id) + 1 || null;

  return NextResponse.json({
    score: publicScore(nextScore),
    rank,
    reviewUrl: settings.reviewUrl,
    savesLeft: Math.max(0, settings.maxSubmissionsPerPhone - submissionCount),
    submissionCount,
    updatedExistingScore: Boolean(existingScore),
  });
});
