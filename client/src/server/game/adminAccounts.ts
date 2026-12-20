import "server-only";
import crypto from "crypto";
import { promisify } from "util";
import { MongoServerError } from "mongodb";
import { normalizeEmail } from "@/lib/adminAccount";
import { timingSafeEqual } from "./adminAuth";
import { getDb } from "./storage";

type AdminAccount = {
  // The normalized email, so the database itself rejects duplicates.
  _id: string;
  passwordSalt: string;
  passwordHash: string;
  createdAt: string;
};

const scrypt = promisify<string, string, number, Buffer>(crypto.scrypt);

const hashPassword = async (password: string, salt: string) =>
  (await scrypt(password, salt, 64)).toString("hex");

const accountsCollection = async () =>
  (await getDb()).collection<AdminAccount>("game_admins");

// Returns false when the email is already registered.
export const createAdminAccount = async (email: string, password: string) => {
  const passwordSalt = crypto.randomBytes(16).toString("hex");
  const collection = await accountsCollection();

  try {
    await collection.insertOne({
      _id: normalizeEmail(email),
      passwordSalt,
      passwordHash: await hashPassword(password, passwordSalt),
      createdAt: new Date().toISOString(),
    });
    return true;
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) {
      return false;
    }

    throw error;
  }
};

export const verifyAdminAccount = async (email: string, password: string) => {
  const collection = await accountsCollection();
  const account = await collection.findOne({ _id: normalizeEmail(email) });
  // Hash even when nothing is found, so timing does not reveal known emails.
  const hash = await hashPassword(password, account?.passwordSalt || "unknown");

  return Boolean(account) && timingSafeEqual(hash, account?.passwordHash || "");
};
