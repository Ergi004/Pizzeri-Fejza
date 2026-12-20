import { withDbErrors } from "@/server/game/apiErrors";
import {
  requireAdminSession,
  unauthorized,
} from "@/server/game/adminAuth";
import { deleteScoreById, updateScoreById } from "@/server/game/storage";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ScoreRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export const DELETE = withDbErrors("DELETE admin/game/scores/[id]", async (_request: NextRequest, { params }: ScoreRouteProps) => {
  if (!(await requireAdminSession())) {
    return unauthorized();
  }

  const { id } = await params;

  if (!(await deleteScoreById(id))) {
    return NextResponse.json({ error: "Score not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
});

export const PATCH = withDbErrors("PATCH admin/game/scores/[id]", async (request: NextRequest, { params }: ScoreRouteProps) => {
  if (!(await requireAdminSession())) {
    return unauthorized();
  }

  const { id } = await params;
  const body = await request.json().catch(() => null);
  const prizeStatus =
    body && typeof body.prizeStatus === "string" ? body.prizeStatus : "";

  if (!["pending", "contacted", "given"].includes(prizeStatus)) {
    return NextResponse.json({ error: "Invalid prize status." }, { status: 400 });
  }

  const now = new Date().toISOString();
  const found = await updateScoreById(id, (score) => ({
    prizeStatus: prizeStatus as "pending" | "contacted" | "given",
    contactedAt:
      prizeStatus === "contacted" || prizeStatus === "given"
        ? score.contactedAt || now
        : null,
    prizeGivenAt: prizeStatus === "given" ? score.prizeGivenAt || now : null,
  }));

  if (!found) {
    return NextResponse.json({ error: "Score not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
});
