import "server-only";
import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const adminSessionCookieName = "pizzeria_fejza_admin";

const encoder = new TextEncoder();

const base64Url = (value: string | Buffer) =>
  Buffer.from(value)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");

const getSessionSecret = () => process.env.ADMIN_SESSION_SECRET || "";

const sign = (payload: string) =>
  crypto.createHmac("sha256", getSessionSecret()).update(payload).digest("hex");

export const timingSafeEqual = (a: string, b: string) => {
  const left = encoder.encode(a);
  const right = encoder.encode(b);

  if (left.length !== right.length) {
    return false;
  }

  return crypto.timingSafeEqual(left, right);
};

export const hashAdminPassword = (password: string) =>
  crypto.createHash("sha256").update(password).digest("hex");

export const verifyAdminPassword = (password: string) => {
  const configuredHash = process.env.ADMIN_PASSWORD_HASH;
  const configuredPassword = process.env.ADMIN_PASSWORD;

  if (configuredHash) {
    return timingSafeEqual(hashAdminPassword(password), configuredHash);
  }

  if (configuredPassword) {
    return timingSafeEqual(password, configuredPassword);
  }

  return false;
};

export const verifyAdminEmail = (email: string) => {
  const configuredEmail = process.env.ADMIN_EMAIL;

  if (!configuredEmail) {
    return false;
  }

  return timingSafeEqual(email.trim().toLowerCase(), configuredEmail.toLowerCase());
};

export const createAdminSessionValue = () => {
  const secret = getSessionSecret();

  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is required.");
  }

  const payload = JSON.stringify({
    sub: "admin",
    iat: Date.now(),
  });
  const encodedPayload = base64Url(payload);

  return `${encodedPayload}.${sign(encodedPayload)}`;
};

export const isValidAdminSession = (sessionValue?: string) => {
  if (!sessionValue || !getSessionSecret()) {
    return false;
  }

  const [payload, signature] = sessionValue.split(".");

  if (!payload || !signature) {
    return false;
  }

  return timingSafeEqual(sign(payload), signature);
};

export const requireAdminSession = async () => {
  const cookieStore = await cookies();
  return isValidAdminSession(cookieStore.get(adminSessionCookieName)?.value);
};

export const unauthorized = () =>
  NextResponse.json({ error: "Unauthorized" }, { status: 401 });

export const setAdminSessionCookie = (response: NextResponse, value: string) => {
  response.cookies.set(adminSessionCookieName, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
};

export const clearAdminSessionCookie = (response: NextResponse) => {
  response.cookies.set(adminSessionCookieName, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
};
