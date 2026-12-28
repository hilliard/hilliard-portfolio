import pg from 'pg';

const { Pool } = pg;

const connectionString = process.env.DATABASE_URL || import.meta.env.DATABASE_URL;

const useSsl =
  Boolean(connectionString) &&
  (process.env.DATABASE_SSL === 'true' ||
    /[?&]sslmode=(require|verify-ca|verify-full)/i.test(connectionString!));

let pool: pg.Pool | null = null;

if (connectionString) {
  try {
    pool = new Pool({
      connectionString,
      ssl: useSsl ? { rejectUnauthorized: false } : undefined,
    });
  } catch (err) {
    console.warn('Postgres connection pool failed to initialize:', err);
  }
} else {
  console.info('DATABASE_URL not set — running without PostgreSQL persistence.');
}

export const query = async (text: string, params?: unknown[]) => {
  if (!pool) {
    throw new Error('Database pool not configured.');
  }
  return pool.query(text, params);
};

export const getClient = async () => {
  if (!pool) {
    throw new Error('Database pool not configured.');
  }
  return pool.connect();
};

export const isDbConnected = (): boolean => {
  return pool !== null;
};
