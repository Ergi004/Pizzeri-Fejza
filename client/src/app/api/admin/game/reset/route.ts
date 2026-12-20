import { withDbErrors } from "@/server/game/apiErrors";
import {
  requireAdminSession,
  unauthorized,
} from "@/server/game/adminAuth";
import { archiveAndResetScores } from "@/server/game/storage";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = withDbErrors("POST admin/game/reset", async () => {
  if (!(await requireAdminSession())) {
    return unauthorized();
  }

  const result = await archiveAndResetScores();

  return NextResponse.json(result);
});
