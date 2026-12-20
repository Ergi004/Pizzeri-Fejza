// Rules shared by the browser and the server, so both count the same way.

export const defaultSubmitsPerWeek = 3;
export const maxNameLength = 40;

// "+355 69 123 4567", "00355691234567" and "069 123 4567" are one phone.
export const canonicalPhone = (phone: string) => {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, "").replace(/^00/, "");
  const hasCountryCode = trimmed.startsWith("+") || trimmed.startsWith("00");
  const albanian = /^(?:355|0)?0?(6\d{8})$/.exec(digits);

  if (albanian && (!hasCountryCode || digits.startsWith("355"))) {
    return `0${albanian[1]}`;
  }

  return hasCountryCode ? `+${digits}` : digits;
};

export const isValidName = (name: string) =>
  name.trim().length >= 2 && name.trim().length <= maxNameLength;

export const isValidPhone = (phone: string) => {
  const length = canonicalPhone(phone).length;
  return length >= 7 && length <= 16;
};

// Monday of the current week in Albania, as YYYY-MM-DD.
export const getGameWeek = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Tirane",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(date);
  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);
  const day = new Date(Date.UTC(get("year"), get("month") - 1, get("day")));

  day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7));
  return day.toISOString().slice(0, 10);
};
