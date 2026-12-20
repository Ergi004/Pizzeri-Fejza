export type GameSettings = {
  gameOnline: boolean;
  maxScore: number;
  minGameDurationMs: number;
  maxGameDurationMs?: number;
  suspiciousScorePerSecond?: number;
  maxSubmissionsPerPhone: number;
  reviewUrl: string;
  competitionTitle?: string;
  updatedAt?: string;
  lastResetAt?: string;
  prizes: {
    first: string;
    second: string;
    third: string;
  };
};

export type EncryptedValue = {
  iv: string;
  tag: string;
  value: string;
};

export type GameScore = {
  id: string;
  name: string;
  score: number;
  phoneEncrypted: EncryptedValue | null;
  phoneHash: string;
  createdAt: string;
  ipAddress: string;
  userAgent: string;
  durationMs: number;
  submissionCount?: number;
  // Week the count belongs to (its Monday, YYYY-MM-DD).
  submissionWeek?: string;
  updatedAt?: string;
  suspicious: boolean;
  suspiciousReasons: string[];
  prizeStatus?: "pending" | "contacted" | "given";
  contactedAt?: string | null;
  prizeGivenAt?: string | null;
};

export type PublicGameScore = {
  name: string;
  score: number;
  createdAt: string;
};

export type AdminGameScore = GameScore & {
  rank: number;
  phone: string;
};
