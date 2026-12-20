import {
  requireAdminSession,
  unauthorized,
} from "@/server/game/adminAuth";
import { listScoreArchives } from "@/server/game/storage";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = async () => {
  if (!(await requireAdminSession())) {
    return unauthorized();
  }

  const archives = await listScoreArchives();

  return NextResponse.json({ archives });
};
