import "server-only";
import { revalidateTag, unstable_cache } from "next/cache";
import {
  defaultOpeningHours,
  parseOpeningHours,
  type OpeningHours,
} from "@/lib/openingHours";
import { getDb } from "@/server/game/storage";

const openingHoursTag = "opening-hours";
const documentId = "opening-hours";

type OpeningHoursDocument = OpeningHours & { _id: string };

const collection = async () =>
  (await getDb()).collection<OpeningHoursDocument>("site_settings");

// Straight from the database, for the admin panel.
export const readOpeningHours = async (): Promise<OpeningHours> => {
  const document = await (await collection()).findOne({ _id: documentId });
  const parsed = parseOpeningHours(document);

  return parsed
    ? { ...parsed, updatedAt: document?.updatedAt }
    : defaultOpeningHours;
};

export const writeOpeningHours = async (hours: OpeningHours) => {
  const next = { days: hours.days, updatedAt: new Date().toISOString() };

  await (await collection()).updateOne(
    { _id: documentId },
    { $set: next },
    { upsert: true }
  );
  // Prerendered pages that show the hours are rebuilt on their next visit.
  revalidateTag(openingHoursTag);

  return next;
};

const readCachedOpeningHours = unstable_cache(
  readOpeningHours,
  ["opening-hours"],
  { tags: [openingHoursTag] }
);

// After a failure, skip the database for a while instead of waiting for the
// connection timeout on every page that is being rendered.
let failedAt = 0;

// For public pages. Falls back to the default hours, so the site still renders
// when the database cannot be reached.
export const getOpeningHours = async (): Promise<OpeningHours> => {
  if (Date.now() - failedAt < 60_000) {
    return defaultOpeningHours;
  }

  try {
    return await readCachedOpeningHours();
  } catch (error) {
    failedAt = Date.now();
    console.error("Could not read opening hours, using defaults", error);
    return defaultOpeningHours;
  }
};
