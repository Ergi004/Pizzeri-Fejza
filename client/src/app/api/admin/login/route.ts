import { verifyAdminAccount } from "@/server/game/adminAccounts";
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

  // The owner login from the environment works even without the database.
  let isValid = verifyAdminEmail(email) && verifyAdminPassword(password);

  if (!isValid) {
    try {
      isValid = await verifyAdminAccount(email, password);
    } catch (error) {
      console.error("Admin login failed", error);
      return NextResponse.json({ error: "Login failed." }, { status: 503 });
    }
  }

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
