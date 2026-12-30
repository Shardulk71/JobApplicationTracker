import "server-only";
import { queryAsUser } from "@/lib/server/db";

/** The free AI and search allowance is shared by everyone, so each person gets a part of it. */
const DAILY_LIMIT = 20;

export const LIMIT_MESSAGE = `You have used AI and search ${DAILY_LIMIT} times today, which is the daily limit. Try again tomorrow`;

/**
 * Returns false when the user has reached today's limit. Call it before the AI or a search,
 * so sending many requests at once cannot pass the limit.
 */
export async function countAiUse(userId: string): Promise<boolean> {
  const counted = await queryAsUser(
    userId,
    (sql) => sql`
      insert into app.ai_uses as today (user_id) values (${userId})
      on conflict (user_id, used_on) do update set uses = today.uses + 1 where today.uses < ${DAILY_LIMIT}
      returning uses`,
  );
  return counted.length > 0;
}
