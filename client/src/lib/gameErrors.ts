// Codes returned by the score API. The client translates them per locale.
export type ScoreErrorCode =
  | "offline"
  | "invalidName"
  | "invalidPhone"
  | "invalidScore"
  | "invalidDuration"
  | "submissionLimit"
  | "saveFailed";
