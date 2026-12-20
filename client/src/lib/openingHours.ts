import type { Locale } from "./i18n";

// Shared by the server (storage, SEO) and the browser (open now badge, admin).

export type DaySchedule = {
  closed: boolean;
  // "HH:MM", 24h, pizzeria time. A closing time at or before the opening time
  // means the day ends after midnight (e.g. 18:00 - 01:00).
  opens: string;
  closes: string;
};

// Always 7 entries, Monday first.
export type OpeningHours = {
  days: DaySchedule[];
  updatedAt?: string;
};

export const pizzeriaTimeZone = "Europe/Tirane";

export const defaultOpeningHours: OpeningHours = {
  days: [
    ...Array.from({ length: 6 }, () => ({
      closed: false,
      opens: "08:00",
      closes: "20:00",
    })),
    { closed: true, opens: "08:00", closes: "20:00" },
  ],
};

const dayNames: Record<Locale, string[]> = {
  al: ["E Hënë", "E Martë", "E Mërkurë", "E Enjte", "E Premte", "E Shtunë", "E Diel"],
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  it: ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"],
};

const closedLabel: Record<Locale, string> = {
  al: "mbyllur",
  en: "closed",
  it: "chiuso",
};

const schemaDayNames = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const getDayNames = (locale: Locale) => dayNames[locale];

const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const sameSchedule = (a: DaySchedule, b: DaySchedule) =>
  a.closed === b.closed &&
  (a.closed || (a.opens === b.opens && a.closes === b.closes));

// Consecutive days with the same hours, e.g. Monday - Saturday.
const groupDays = (days: DaySchedule[]) => {
  const groups: { from: number; to: number; schedule: DaySchedule }[] = [];

  days.forEach((schedule, index) => {
    const last = groups[groups.length - 1];

    if (last && sameSchedule(last.schedule, schedule)) {
      last.to = index;
    } else {
      groups.push({ from: index, to: index, schedule });
    }
  });

  return groups;
};

// "Monday - Saturday: 08:00 - 20:00. Sunday: closed"
export const formatOpeningHours = (hours: OpeningHours, locale: Locale) => {
  const names = dayNames[locale];

  return groupDays(hours.days)
    .map(({ from, to, schedule }) => {
      const label = from === to ? names[from] : `${names[from]} - ${names[to]}`;
      const time = schedule.closed
        ? closedLabel[locale]
        : `${schedule.opens} - ${schedule.closes}`;

      return `${label}: ${time}`;
    })
    .join(". ");
};

export const isOpenAt = (hours: OpeningHours, date: Date) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: pizzeriaTimeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const read = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";
  const today = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(
    read("weekday")
  );
  const now = Number(read("hour")) * 60 + Number(read("minute"));

  if (today < 0) {
    return false;
  }

  const todaySchedule = hours.days[today];
  const yesterday = hours.days[(today + 6) % 7];

  if (!todaySchedule.closed) {
    const opens = toMinutes(todaySchedule.opens);
    const closes = toMinutes(todaySchedule.closes);

    if (closes > opens ? now >= opens && now < closes : now >= opens) {
      return true;
    }
  }

  // Still open from a day that ends after midnight.
  if (!yesterday.closed) {
    const opens = toMinutes(yesterday.opens);
    const closes = toMinutes(yesterday.closes);

    if (closes <= opens && now < closes) {
      return true;
    }
  }

  return false;
};

export const openingHoursSpecification = (hours: OpeningHours) =>
  groupDays(hours.days)
    .filter(({ schedule }) => !schedule.closed)
    .map(({ from, to, schedule }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: schemaDayNames.slice(from, to + 1),
      opens: schedule.opens,
      closes: schedule.closes,
    }));

// Returns null when the input is not a valid weekly schedule.
export const parseOpeningHours = (input: unknown): OpeningHours | null => {
  const days =
    input && typeof input === "object"
      ? (input as { days?: unknown }).days
      : undefined;

  if (!Array.isArray(days) || days.length !== 7) {
    return null;
  }

  const parsed: DaySchedule[] = [];

  for (const day of days) {
    if (!day || typeof day !== "object") {
      return null;
    }

    const { closed, opens, closes } = day as Record<string, unknown>;

    if (
      typeof closed !== "boolean" ||
      typeof opens !== "string" ||
      typeof closes !== "string" ||
      !timePattern.test(opens) ||
      !timePattern.test(closes) ||
      (!closed && opens === closes)
    ) {
      return null;
    }

    parsed.push({ closed, opens, closes });
  }

  return { days: parsed };
};
