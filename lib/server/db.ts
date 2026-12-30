import "server-only";
import postgres from "postgres";
import { getDatabaseUrl } from "@/lib/server/env";

// Kept on globalThis so reloading code in development does not open more connections.
const store = globalThis as unknown as { database?: postgres.Sql };

function getDatabase() {
  // The transaction pooler does not support prepared statements.
  store.database ??= postgres(getDatabaseUrl(), { ssl: "require", prepare: false, max: 5, idle_timeout: 20 });
  return store.database;
}

/**
 * The only way to query the database. Tells it who is signed in, so its privacy rules apply.
 * Always take userId from requireUser. Values inside sql`...` are sent as parameters.
 */
export async function queryAsUser<Result>(
  userId: string,
  run: (sql: postgres.TransactionSql) => Promise<Result>,
): Promise<Result> {
  const result = await getDatabase().begin(async (sql) => {
    await sql`select set_config('app.user_id', ${userId}, true)`;
    return run(sql);
  });
  return result as Result;
}
