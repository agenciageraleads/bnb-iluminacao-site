import { PgDialect } from 'drizzle-orm/pg-core'
import { up } from '../src/migrations/20261207_180000_add_publicador_role'

// Generates the reviewed one-migration SQL. Never opens a connection.
const [databaseName] = process.argv.slice(2)
if (!databaseName || !/^[a-zA-Z0-9_-]+$/.test(databaseName)) {
    throw new Error('Usage: tsx scripts/publicador-migration-sql.ts EXPECTED_DATABASE')
}

const statements: string[] = []
const dialect = new PgDialect()
await up({ db: { execute: async (statement: Parameters<PgDialect['sqlToQuery']>[0]) => { statements.push(dialect.sqlToQuery(statement).sql.trim()) } } } as never)
console.log(`-- Exact migration 20261207_180000_add_publicador_role (additive only).
BEGIN;
SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '60s';
SET LOCAL search_path = public;
DO $$ BEGIN
  IF current_database() <> '${databaseName}' THEN RAISE EXCEPTION 'Unexpected database; migration refused'; END IF;
  IF to_regclass('public.payload_migrations') IS NULL THEN RAISE EXCEPTION 'Payload registry missing; review migration history first'; END IF;
  IF EXISTS (SELECT 1 FROM public.payload_migrations WHERE name = '20261207_180000_add_publicador_role') THEN RAISE EXCEPTION 'Migration already registered'; END IF;
END $$;
${statements.join('\n')}
INSERT INTO public.payload_migrations (name, batch) SELECT '20261207_180000_add_publicador_role', COALESCE(MAX(batch), 0) + 1 FROM public.payload_migrations;
COMMIT;
`)
