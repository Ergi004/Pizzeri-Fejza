import { withDbErrors } from "@/server/game/apiErrors";
import { readGameSettings } from "@/server/game/storage";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = withDbErrors("GET game/settings", async () => {
  const settings = await readGameSettings();

  return NextResponse.json(settings);
});
