import { readGameSettings } from "@/server/game/storage";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = async () => {
  const settings = await readGameSettings();

  return NextResponse.json(settings);
};
