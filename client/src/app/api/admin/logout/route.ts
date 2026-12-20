import { clearAdminSessionCookie } from "@/server/game/adminAuth";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = async () => {
  const response = NextResponse.json({ ok: true });
  clearAdminSessionCookie(response);

  return response;
};
