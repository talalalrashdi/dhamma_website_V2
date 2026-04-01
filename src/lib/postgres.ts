import { Pool, type PoolClient } from "pg";

let pool: Pool | null = null;

export function isPostgresEnabled() {
  return Boolean(process.env.DATABASE_URL);
}

function shouldUseSsl() {
  if (!process.env.DATABASE_URL) {
    return false;
  }

  if (process.env.PGSSLMODE === "disable") {
    return false;
  }

  return process.env.NODE_ENV === "production";
}

export function getPostgresPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: shouldUseSsl() ? { rejectUnauthorized: false } : undefined,
    });
  }

  return pool;
}

export async function withPostgresClient<T>(
  operation: (client: PoolClient) => Promise<T>,
) {
  const client = await getPostgresPool().connect();

  try {
    return await operation(client);
  } finally {
    client.release();
  }
}
