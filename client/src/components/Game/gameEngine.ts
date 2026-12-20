export type ItemKind = "good" | "bad";

type BaseItem = {
  key: "cheese" | "tomato" | "basil" | "mushroom" | "bad-tomato" | "bad-mushroom";
  src: string;
  points: number;
};

export type ItemKey = BaseItem["key"];

export type FallingItem = {
  id: number;
  key: ItemKey;
  kind: ItemKind;
  src: string;
  // Horizontal position as a 0-1 share of the playfield, so a resize or
  // rotation never strands items (or the player) outside the screen.
  xRatio: number;
  y: number;
  points: number;
  speed: number;
  isGolden: boolean;
  tilt: number;
};

export type CatchEffect = {
  id: number;
  xRatio: number;
  y: number;
  points: number;
  kind: ItemKind;
  bornAt: number;
};

export type GameState = {
  elapsedMs: number;
  spawnTimerMs: number;
  nextId: number;
  score: number;
  streak: number;
  bestStreak: number;
  caught: number;
  items: FallingItem[];
  effects: CatchEffect[];
};

type Difficulty = {
  spawnEveryMs: number;
  itemsPerSpawn: number;
  minSpeed: number;
  maxSpeed: number;
  badChance: number;
};

export const gameDurationMs = 60000;
export const catcherWidth = 118;
export const catcherHeight = 82;
export const catcherBottom = 28;
export const itemSize = 52;
export const effectDurationMs = 620;

const hitboxSize = 48;
const goldenChance = 0.06;
// A slow frame must not let items jump through the box.
const maxFrameMs = 100;
const assetBasePath = "/images/game";

export const boxImage = `${assetBasePath}/pizza-box-open.png`;

export const goodItems: readonly BaseItem[] = [
  { key: "cheese", src: `${assetBasePath}/ingredient-cheese.png`, points: 10 },
  { key: "tomato", src: `${assetBasePath}/ingredient-tomato.png`, points: 15 },
  { key: "mushroom", src: `${assetBasePath}/ingredient-mushroom.png`, points: 15 },
  { key: "basil", src: `${assetBasePath}/ingredient-basil.png`, points: 20 },
];

export const badItems: readonly BaseItem[] = [
  { key: "bad-tomato", src: `${assetBasePath}/bad-tomato.png`, points: -15 },
  { key: "bad-mushroom", src: `${assetBasePath}/bad-mushroom.png`, points: -25 },
];

const getDifficulty = (elapsedMs: number): Difficulty => {
  if (elapsedMs < 15000) {
    return {
      spawnEveryMs: 520,
      itemsPerSpawn: 1,
      minSpeed: 165,
      maxSpeed: 215,
      badChance: 0.08,
    };
  }

  if (elapsedMs < 35000) {
    return {
      spawnEveryMs: 420,
      itemsPerSpawn: 2,
      minSpeed: 205,
      maxSpeed: 270,
      badChance: 0.18,
    };
  }

  return {
    spawnEveryMs: 320,
    itemsPerSpawn: 3,
    minSpeed: 250,
    maxSpeed: 345,
    badChance: 0.28,
  };
};

// The score API only accepts multiples of 5, so every bonus must be one too.
export const getStreakBonus = (streak: number) =>
  streak >= 10 ? 10 : streak >= 5 ? 5 : 0;

const randomBetween = (min: number, max: number) =>
  Math.random() * (max - min) + min;

const chooseRandom = <T,>(items: readonly T[]) =>
  items[Math.floor(Math.random() * items.length)];

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const clampPlayerRatio = (ratio: number, width: number) => {
  const edge = catcherWidth / 2 / width;
  return clamp(ratio, edge, 1 - edge);
};

export const createGameState = (): GameState => ({
  elapsedMs: 0,
  spawnTimerMs: getDifficulty(0).spawnEveryMs,
  nextId: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  caught: 0,
  items: [],
  effects: [],
});

const isCaught = (
  item: FallingItem,
  playerX: number,
  width: number,
  height: number
) => {
  const boxTop = height - catcherHeight - catcherBottom;
  const reach = hitboxSize * 0.38;
  const itemX = item.xRatio * width;

  return (
    Math.abs(itemX - playerX) < catcherWidth * 0.42 + reach &&
    item.y - reach < boxTop + catcherHeight * 0.9 &&
    item.y + reach > boxTop + catcherHeight * 0.14
  );
};

// Advances the game by one frame and returns the next state.
export const stepGame = (
  state: GameState,
  frameMs: number,
  playerRatio: number,
  field: { width: number; height: number },
  maxScore: number
): GameState => {
  const deltaMs = clamp(frameMs, 0, maxFrameMs);
  const elapsedMs = Math.min(state.elapsedMs + deltaMs, gameDurationMs);
  const difficulty = getDifficulty(elapsedMs);
  const next: GameState = {
    ...state,
    elapsedMs,
    spawnTimerMs: state.spawnTimerMs + deltaMs,
    items: [],
    effects: state.effects.filter(
      (effect) => elapsedMs - effect.bornAt < effectDurationMs
    ),
  };

  for (const current of state.items) {
    const item = { ...current, y: current.y + (current.speed * deltaMs) / 1000 };

    if (isCaught(item, playerRatio * field.width, field.width, field.height)) {
      const isGood = item.kind === "good";

      next.streak = isGood ? next.streak + 1 : 0;
      next.bestStreak = Math.max(next.bestStreak, next.streak);
      next.caught += isGood ? 1 : 0;

      const bonus = isGood ? getStreakBonus(next.streak) : 0;
      const score = clamp(next.score + item.points + bonus, 0, maxScore);

      next.effects.push({
        id: next.nextId++,
        xRatio: item.xRatio,
        y: item.y - 18,
        points: score - next.score,
        kind: item.kind,
        bornAt: elapsedMs,
      });
      next.score = score;
    } else if (item.y < field.height + itemSize) {
      next.items.push(item);
    }
  }

  while (next.spawnTimerMs >= difficulty.spawnEveryMs) {
    next.spawnTimerMs -= difficulty.spawnEveryMs;

    for (let index = 0; index < difficulty.itemsPerSpawn; index += 1) {
      const kind = Math.random() < difficulty.badChance ? "bad" : "good";
      const base = chooseRandom(kind === "bad" ? badItems : goodItems);
      const isGolden = kind === "good" && Math.random() < goldenChance;
      const edge = itemSize / 2 + 10;

      next.items.push({
        id: next.nextId++,
        key: base.key,
        src: base.src,
        kind,
        isGolden,
        points: isGolden ? base.points * 2 : base.points,
        xRatio: randomBetween(edge, field.width - edge) / field.width,
        y: -itemSize - index * randomBetween(18, 42),
        speed: randomBetween(difficulty.minSpeed, difficulty.maxSpeed),
        tilt: randomBetween(-60, 60),
      });
    }
  }

  return next;
};
