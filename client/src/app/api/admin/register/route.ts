import {
  isValidEmail,
  isValidPassword,
  normalizeEmail,
  type RegisterErrorCode,
} from "@/lib/adminAccount";
import { createAdminAccount } from "@/server/game/adminAccounts";
import {
  createAdminSessionValue,
  setAdminSessionCookie,
  verifyAdminEmail,
} from "@/server/game/adminAuth";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (error: RegisterErrorCode, status: number) =>
  NextResponse.json({ error }, { status });

export const POST = async (request: NextRequest) => {
  const body = await request.json().catch(() => null);
  const read = (key: string) =>
    body && typeof body[key] === "string" ? (body[key] as string) : "";
  const email = normalizeEmail(read("email"));
  const password = read("password");

  if (!isValidEmail(email)) {
    return fail("invalidEmail", 400);
  }

  if (!isValidPassword(password)) {
    return fail("passwordLength", 400);
  }

  try {
    // Created before the account, so a missing secret leaves nothing behind.
    const sessionValue = createAdminSessionValue();

    if (verifyAdminEmail(email) || !(await createAdminAccount(email, password))) {
      return fail("emailTaken", 409);
    }

    const response = NextResponse.json({ ok: true }, { status: 201 });
    setAdminSessionCookie(response, sessionValue);
    return response;
  } catch (error) {
    console.error("Admin registration failed", error);
    return fail("registerFailed", 500);
  }
};
