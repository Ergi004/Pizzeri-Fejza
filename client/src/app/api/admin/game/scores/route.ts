import { withDbErrors } from "@/server/game/apiErrors";
import {
  requireAdminSession,
  unauthorized,
} from "@/server/game/adminAuth";
import { decryptPhone } from "@/server/game/crypto";
import { readScores, sortScores } from "@/server/game/storage";
import type { AdminGameScore } from "@/server/game/types";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = withDbErrors("GET admin/game/scores", async () => {
  if (!(await requireAdminSession())) {
    return unauthorized();
  }

  const scores = sortScores(await readScores());
  const adminScores: AdminGameScore[] = scores.map((score, index) => ({
    ...score,
    rank: index + 1,
    phone: (() => {
      try {
        return decryptPhone(score.phoneEncrypted);
      } catch {
        return "Could not decrypt";
      }
    })(),
    prizeStatus: score.prizeStatus || "pending",
    contactedAt: score.contactedAt || null,
    prizeGivenAt: score.prizeGivenAt || null,
  }));

  return NextResponse.json({ scores: adminScores });
});
