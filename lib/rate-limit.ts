import { sql } from "drizzle-orm";
import { db } from "./db";
import { rateLimits } from "./schema";

/** Fixed-window limiter stored in Postgres. Returns true if the request is allowed. */
export async function rateLimit(key: string, limit: number, windowSec: number) {
  const rows = await db()
    .insert(rateLimits)
    .values({ key, count: 1, windowStart: new Date() })
    .onConflictDoUpdate({
      target: rateLimits.key,
      set: {
        count: sql`case when ${rateLimits.windowStart} < now() - make_interval(secs => ${windowSec}) then 1 else ${rateLimits.count} + 1 end`,
        windowStart: sql`case when ${rateLimits.windowStart} < now() - make_interval(secs => ${windowSec}) then now() else ${rateLimits.windowStart} end`,
      },
    })
    .returning({ count: rateLimits.count });
  return (rows[0]?.count ?? 0) <= limit;
}
