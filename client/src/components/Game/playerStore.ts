import { getGameWeek } from "@/lib/gamePlayer";

export type Player = {
  name: string;
  phone: string;
};

export type PendingScore = Player & {
  id: string;
  week: string;
  score: number;
  durationMs: number;
};

type WeekRecord = {
  week: string;
  // Scores the server accepted this week. Playing itself is unlimited.
  submits: number;
  best: number;
};

type PlayerStore = {
  player: Player | null;
  // Keyed by phone, so several people can share one device.
  weeks: Record<string, WeekRecord>;
  // Finished rounds the server has not accepted yet.
  pending: PendingScore[];
  // Opened the review page before, so do not ask again.
  hasReviewed: boolean;
};

const storageKey = "pizzeria-fejza-game";
const emptyStore: PlayerStore = {
  player: null,
  weeks: {},
  pending: [],
  hasReviewed: false,
};

// Used when the browser blocks local storage (some private modes).
let memoryStore = emptyStore;

const readStore = (): PlayerStore => {
  try {
    const raw = window.localStorage.getItem(storageKey);

    if (!raw) {
      return memoryStore;
    }

    const stored = JSON.parse(raw) as Partial<PlayerStore> | null;

    return {
      player: stored?.player || null,
      weeks: stored?.weeks || {},
      pending: Array.isArray(stored?.pending) ? stored.pending : [],
      hasReviewed: stored?.hasReviewed === true,
    };
  } catch {
    return memoryStore;
  }
};

const writeStore = (store: PlayerStore) => {
  memoryStore = store;

  try {
    window.localStorage.setItem(storageKey, JSON.stringify(store));
  } catch {
    // Kept in memory until the page is closed.
  }
};

const currentRecord = (store: PlayerStore, phone: string): WeekRecord => {
  const week = getGameWeek();
  const record = store.weeks[phone];
  return record?.week === week ? record : { week, submits: 0, best: 0 };
};

export const readPlayer = () => readStore().player;

export const savePlayer = (player: Player) =>
  writeStore({ ...readStore(), player });

export const readHasReviewed = () => readStore().hasReviewed;

export const saveHasReviewed = () =>
  writeStore({ ...readStore(), hasReviewed: true });

const updateRecord = (phone: string, changes: Partial<WeekRecord>) => {
  const store = readStore();

  writeStore({
    ...store,
    weeks: {
      ...store.weeks,
      [phone]: { ...currentRecord(store, phone), ...changes },
    },
  });
};

export const readWeeklyBest = (phone: string) =>
  currentRecord(readStore(), phone).best;

export const recordScore = (phone: string, score: number) =>
  updateRecord(phone, { best: Math.max(readWeeklyBest(phone), score) });

export const setSubmits = (phone: string, submits: number) =>
  updateRecord(phone, { submits });

// Scores still waiting to be sent use up a submit as well.
export const countSubmits = (phone: string) =>
  currentRecord(readStore(), phone).submits +
  readPending().filter((item) => item.phone === phone).length;

export const queueScore = (
  player: Player,
  score: number,
  durationMs: number
): string => {
  const store = readStore();
  const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  writeStore({
    ...store,
    pending: [
      ...store.pending,
      { ...player, id, week: getGameWeek(), score, durationMs },
    ],
  });
  return id;
};

// Scores from an earlier week no longer belong on this week's leaderboard.
export const readPending = () => {
  const store = readStore();
  const week = getGameWeek();
  const pending = store.pending.filter((item) => item.week === week);

  if (pending.length !== store.pending.length) {
    writeStore({ ...store, pending });
  }

  return pending;
};

export const removePending = (id: string) => {
  const store = readStore();
  writeStore({
    ...store,
    pending: store.pending.filter((item) => item.id !== id),
  });
};
