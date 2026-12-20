import { publicScore, readScores, sortScores } from "@/server/game/storage";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = async () => {
  const scores = await readScores();
  const leaderboard = sortScores(scores).slice(0, 20).map(publicScore);

  return NextResponse.json({ leaderboard });
};
