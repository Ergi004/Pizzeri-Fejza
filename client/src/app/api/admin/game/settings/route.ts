import { withDbErrors } from "@/server/game/apiErrors";
import {
  requireAdminSession,
  unauthorized,
} from "@/server/game/adminAuth";
import { readGameSettings, writeGameSettings } from "@/server/game/storage";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = withDbErrors("GET admin/game/settings", async () => {
  if (!(await requireAdminSession())) {
    return unauthorized();
  }

  const settings = await readGameSettings();
  return NextResponse.json({ settings });
});

export const PATCH = withDbErrors("PATCH admin/game/settings", async (request: NextRequest) => {
  if (!(await requireAdminSession())) {
    return unauthorized();
  }

  const settings = await readGameSettings();
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const nextSettings = {
    ...settings,
    ...(typeof body.gameOnline === "boolean"
      ? { gameOnline: body.gameOnline }
      : {}),
    ...(typeof body.competitionTitle === "string"
      ? { competitionTitle: body.competitionTitle.trim().slice(0, 80) }
      : {}),
    updatedAt: new Date().toISOString(),
  };

  await writeGameSettings(nextSettings);

  return NextResponse.json({ settings: nextSettings });
});
