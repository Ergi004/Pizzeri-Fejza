import {
  createAdminSessionValue,
  setAdminSessionCookie,
  verifyAdminEmail,
  verifyAdminPassword,
} from "@/server/game/adminAuth";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = async (request: NextRequest) => {
  const body = await request.json().catch(() => null);
  const email = body && typeof body.email === "string" ? body.email : "";
  const password =
    body && typeof body.password === "string" ? body.password : "";

  const isValid = verifyAdminEmail(email) && verifyAdminPassword(password);

  if (!isValid) {
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  let sessionValue = "";

  try {
    sessionValue = createAdminSessionValue();
  } catch {
    return NextResponse.json(
      { error: "Admin session secret is not configured." },
      { status: 500 }
    );
  }

  const response = NextResponse.json({ ok: true });
  setAdminSessionCookie(response, sessionValue);

  return response;
};
