import "server-only";
import { NextResponse } from "next/server";
import type { ScoreErrorCode } from "@/lib/gameErrors";

// Turns a failure inside a route (most often MongoDB being unreachable) into a
// JSON 503 and logs the real cause, so it shows up in the Vercel function logs
// instead of an opaque error page.
export const withDbErrors =
  <Args extends unknown[]>(
    name: string,
    handler: (...args: Args) => Promise<Response>
  ) =>
  async (...args: Args) => {
    try {
      return await handler(...args);
    } catch (error) {
      console.error(`[${name}] request failed`, error);

      return NextResponse.json(
        {
          error: "The service is temporarily unavailable.",
          errors: ["saveFailed"] satisfies ScoreErrorCode[],
        },
        { status: 503 }
      );
    }
  };
