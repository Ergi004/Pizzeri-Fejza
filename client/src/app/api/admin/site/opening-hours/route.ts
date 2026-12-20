import { parseOpeningHours } from "@/lib/openingHours";
import { requireAdminSession, unauthorized } from "@/server/game/adminAuth";
import { withDbErrors } from "@/server/game/apiErrors";
import { readOpeningHours, writeOpeningHours } from "@/server/site/openingHours";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = withDbErrors("GET admin/site/opening-hours", async () => {
  if (!(await requireAdminSession())) {
    return unauthorized();
  }

  return NextResponse.json({ hours: await readOpeningHours() });
});

export const PUT = withDbErrors(
  "PUT admin/site/opening-hours",
  async (request: NextRequest) => {
    if (!(await requireAdminSession())) {
      return unauthorized();
    }

    const hours = parseOpeningHours(await request.json().catch(() => null));

    if (!hours) {
      return NextResponse.json(
        { error: "Invalid opening hours." },
        { status: 400 }
      );
    }

    return NextResponse.json({ hours: await writeOpeningHours(hours) });
  }
);
