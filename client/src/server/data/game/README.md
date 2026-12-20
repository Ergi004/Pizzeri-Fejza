# Legacy Game MVP Storage

The game storage layer now uses MongoDB through `src/server/game/storage.ts`.

The JSON files in this folder are legacy local MVP data and are not used by the current MongoDB-backed implementation. Keep them only as a reference or remove them after confirming MongoDB data is working in production.
