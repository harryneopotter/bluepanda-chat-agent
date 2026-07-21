import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Client } = pg;

const defaultDatabaseUrl =
  "postgresql://bluepanda_chat:bluepanda_chat@localhost:5432/bluepanda_chat";

function currentDirectory(): string {
  return path.dirname(fileURLToPath(import.meta.url));
}

async function readMigrationFiles(): Promise<readonly string[]> {
  const migrationsDirectory = path.resolve(currentDirectory(), "..", "migrations");
  const entries = await fs.readdir(migrationsDirectory);

  return entries.filter((entry) => entry.endsWith(".sql")).sort();
}

async function migrate(): Promise<void> {
  const connectionString = process.env.DATABASE_URL ?? defaultDatabaseUrl;
  const migrationsDirectory = path.resolve(currentDirectory(), "..", "migrations");
  const migrationFiles = await readMigrationFiles();
  const client = new Client({ connectionString });

  await client.connect();

  try {
    await client.query("BEGIN");
    await client.query(`
      CREATE TABLE IF NOT EXISTS _bluepanda_migrations (
        filename text PRIMARY KEY,
        applied_at timestamptz NOT NULL DEFAULT now()
      )
    `);

    for (const filename of migrationFiles) {
      const existing = await client.query<{ filename: string }>(
        "SELECT filename FROM _bluepanda_migrations WHERE filename = $1",
        [filename]
      );

      if (existing.rowCount === 0) {
        const sql = await fs.readFile(path.join(migrationsDirectory, filename), "utf8");
        await client.query(sql);
        await client.query("INSERT INTO _bluepanda_migrations (filename) VALUES ($1)", [filename]);
      }
    }

    await client.query("COMMIT");
    console.log(`Applied ${migrationFiles.length.toString()} available migration(s).`);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    await client.end();
  }
}

await migrate();
