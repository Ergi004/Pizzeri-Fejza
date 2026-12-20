import "server-only";
import crypto from "crypto";
import type { EncryptedValue } from "./types";

const fallbackSecret =
  "development-only-pizzeria-fejza-game-secret-change-me";

const getSecret = () =>
  process.env.GAME_PHONE_ENCRYPTION_KEY ||
  process.env.GAME_PHONE_HASH_SECRET ||
  fallbackSecret;

const getKey = () => crypto.createHash("sha256").update(getSecret()).digest();

export const normalizePhone = (phone: string) => phone.replace(/[^\d+]/g, "");

export const hashPhone = (phone: string) =>
  crypto
    .createHmac("sha256", getSecret())
    .update(normalizePhone(phone))
    .digest("hex");

export const encryptPhone = (phone: string): EncryptedValue => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", getKey(), iv);
  const encrypted = Buffer.concat([
    cipher.update(normalizePhone(phone), "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();

  return {
    iv: iv.toString("base64"),
    tag: tag.toString("base64"),
    value: encrypted.toString("base64"),
  };
};

export const decryptPhone = (encrypted: EncryptedValue | null) => {
  if (!encrypted) {
    return "";
  }

  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    getKey(),
    Buffer.from(encrypted.iv, "base64")
  );

  decipher.setAuthTag(Buffer.from(encrypted.tag, "base64"));

  return Buffer.concat([
    decipher.update(Buffer.from(encrypted.value, "base64")),
    decipher.final(),
  ]).toString("utf8");
};
