import pg from 'pg';
import fs from 'fs';
import path from 'path';

// Load local .env if present (Node 22+ native support; no dotenv dependency required)
try {
  process.loadEnvFile?.();
} catch {
  // Ignore when .env is absent (e.g., Coolify / Docker runtime env vars)
}

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.log('No DATABASE_URL found. Skipping migration.');
  process.exit(0);
}

const pkgPath = path.join(process.cwd(), 'package.json');
const appVersion = JSON.parse(fs.readFileSync(pkgPath, 'utf8')).version || '0.0.0';

const useSsl =
  process.env.DATABASE_SSL === 'true' ||
  /[?&]sslmode=(require|verify-ca|verify-full)/i.test(connectionString);

const client = new pg.Client({
  connectionString,
  ssl: useSsl ? { rejectUnauthorized: false } : undefined,
});

async function run() {
  try {
    await client.connect();
    console.log(`Connected to PostgreSQL (app v${appVersion}).`);

    // Ensure lockstep migration tracking table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        filename TEXT PRIMARY KEY,
        app_version VARCHAR(32) NOT NULL,
        applied_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);

    const appliedRes = await client.query('SELECT filename FROM schema_migrations');
    const applied = new Set(appliedRes.rows.map((row) => row.filename));

    const migrationsDir = path.join(process.cwd(), 'db/migrations');
    const files = fs
      .readdirSync(migrationsDir)
      .filter((f) => f.endsWith('.sql'))
      .sort();

    let appliedCount = 0;

    for (const file of files) {
      if (applied.has(file)) {
        continue;
      }

      const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
      console.log(`Applying migration ${file} (v${appVersion})...`);

      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query(
          'INSERT INTO schema_migrations (filename, app_version) VALUES ($1, $2)',
          [file, appVersion]
        );
        await client.query('COMMIT');
        appliedCount++;
      } catch (migrationErr) {
        await client.query('ROLLBACK');
        throw migrationErr;
      }
    }

    if (appliedCount === 0) {
      console.log('Database schema is already up to date.');
    } else {
      console.log(`Applied ${appliedCount} new migration(s) successfully.`);
    }
  } catch (err) {
    console.error('Migration error:', err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

run();
