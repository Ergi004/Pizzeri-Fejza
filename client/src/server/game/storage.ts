import "server-only";
import { MongoClient, type Db } from "mongodb";
import type { GameScore, GameSettings, PublicGameScore } from "./types";

type ScoreArchiveDocument = {
  file: string;
  archivedAt: string;
  scores: GameScore[];
};

const settingsId = "game-settings";
const defaultDatabaseName = "pizzeria-fejza";

declare global {
  var pizzeriaFejzaMongoClientPromise: Promise<MongoClient> | undefined;
}

const getMongoUri = () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is required.");
  }

  return uri;
};

const getDatabaseName = () => process.env.MONGODB_DB || defaultDatabaseName;

const getMongoClient = () => {
  if (!global.pizzeriaFejzaMongoClientPromise) {
    const connection = new MongoClient(getMongoUri(), {
      // Fail fast with a clear error instead of hanging until the serverless
      // function times out (e.g. when Atlas blocks the IP).
      serverSelectionTimeoutMS: 8000,
      maxPoolSize: 10,
    }).connect();

    global.pizzeriaFejzaMongoClientPromise = connection;
    // Do not cache a failed connection, otherwise the game stays broken until
    // the server restarts.
    connection.catch(() => {
      if (global.pizzeriaFejzaMongoClientPromise === connection) {
        global.pizzeriaFejzaMongoClientPromise = undefined;
      }
    });
  }

  return global.pizzeriaFejzaMongoClientPromise;
};

export const getDb = async (): Promise<Db> => {
  const client = await getMongoClient();
  return client.db(getDatabaseName());
};

const settingsCollection = async () =>
  (await getDb()).collection<GameSettings & { _id: string }>("game_settings");

const scoresCollection = async () =>
  (await getDb()).collection<GameScore>("game_scores");

const archivesCollection = async () =>
  (await getDb()).collection<ScoreArchiveDocument>("game_archives");

export const defaultGameSettings: GameSettings = {
  gameOnline: true,
  maxScore: 6000,
  minGameDurationMs: 45000,
  maxGameDurationMs: 70000,
  suspiciousScorePerSecond: 70,
  maxSubmissionsPerPhone: 3,
  competitionTitle: "Pizzeria Fejza Pizza Game",
  reviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJaT0JNRgyUBMREcQIemqvqPA",
  prizes: {
    first: "Free large pizza",
    second: "Free medium pizza",
    third: "Free small pizza",
  },
};

const stripMongoId = <T extends { _id?: unknown }>(document: T) => {
  const rest = { ...document };
  delete rest._id;
  return rest;
};

export const readGameSettings = async () => {
  const collection = await settingsCollection();
  const settings = await collection.findOne({ _id: settingsId });

  if (!settings) {
    await collection.insertOne({
      _id: settingsId,
      ...defaultGameSettings,
      updatedAt: new Date().toISOString(),
    });

    return defaultGameSettings;
  }

  return {
    ...defaultGameSettings,
    ...stripMongoId(settings),
  };
};

export const writeGameSettings = async (settings: GameSettings) => {
  const collection = await settingsCollection();
  await collection.updateOne(
    { _id: settingsId },
    {
      $set: {
        ...settings,
        updatedAt: settings.updatedAt || new Date().toISOString(),
      },
    },
    { upsert: true }
  );
};

export const readScores = async () => {
  const collection = await scoresCollection();
  const scores = await collection.find({}).toArray();
  return scores.map((score) => stripMongoId(score));
};

// Scores are written one at a time. Rewriting the whole collection would drop
// scores that other players save at the same moment.
export const upsertScore = async (score: GameScore) => {
  const collection = await scoresCollection();
  await collection.replaceOne({ id: score.id }, score, { upsert: true });
};

export const updateScoreById = async (
  id: string,
  getChanges: (score: GameScore) => Partial<GameScore>
) => {
  const collection = await scoresCollection();
  const score = await collection.findOne({ id });

  if (!score) {
    return false;
  }

  const result = await collection.updateOne({ id }, { $set: getChanges(score) });
  return result.matchedCount > 0;
};

export const deleteScoreById = async (id: string) => {
  const collection = await scoresCollection();
  const result = await collection.deleteOne({ id });
  return result.deletedCount > 0;
};

export const archiveAndResetScores = async () => {
  const scores = await readScores();
  const timestamp = new Date().toISOString();

  if (scores.length > 0) {
    const collection = await archivesCollection();
    await collection.insertOne({
      file: `scores-${timestamp.replace(/[:.]/g, "-")}.json`,
      archivedAt: timestamp,
      scores,
    });

    // Only clear what was archived, so a score saved meanwhile is kept.
    await (await scoresCollection()).deleteMany({
      id: { $in: scores.map((score) => score.id) },
    });
  }

  const settings = await readGameSettings();
  await writeGameSettings({
    ...settings,
    lastResetAt: timestamp,
    updatedAt: timestamp,
  });

  return {
    archivedCount: scores.length,
    resetAt: timestamp,
  };
};

export const listScoreArchives = async () => {
  const collection = await archivesCollection();
  const archives = await collection
    .find({})
    .sort({ archivedAt: -1 })
    .toArray();

  return archives.map((archive) => {
    const sortedScores = sortScores(archive.scores || []);

    return {
      file: archive.file,
      archivedAt: archive.archivedAt,
      scoreCount: archive.scores.length,
      topScores: sortedScores.slice(0, 3).map((score, index) => ({
        rank: index + 1,
        name: score.name,
        score: score.score,
        createdAt: score.createdAt,
      })),
    };
  });
};

export const publicScore = (score: GameScore): PublicGameScore => ({
  name: score.name,
  score: score.score,
  createdAt: score.createdAt,
});

export const sortScores = <T extends { score: number; createdAt: string }>(
  scores: T[]
) =>
  [...scores].sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }

    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });
