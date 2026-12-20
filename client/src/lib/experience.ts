const OPENING_YEAR = 2011;
const OPENING_MONTH_INDEX = 8; // September, zero-based month index.
const OPENING_DAY = 1;

export const getYearsOpen = (date = new Date()) => {
  let years = date.getFullYear() - OPENING_YEAR;
  const hasReachedAnniversary =
    date.getMonth() > OPENING_MONTH_INDEX ||
    (date.getMonth() === OPENING_MONTH_INDEX && date.getDate() >= OPENING_DAY);

  if (!hasReachedAnniversary) {
    years -= 1;
  }

  return Math.max(years, 0);
};
