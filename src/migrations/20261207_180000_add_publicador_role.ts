import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

// Perfil `publicador` e chave de API do Payload. Só acrescenta; não altera linhas.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TYPE "public"."enum_users_role" ADD VALUE IF NOT EXISTS 'publicador';
  `)
  await db.execute(sql`
    ALTER TABLE "users"
      ADD COLUMN IF NOT EXISTS "enable_a_p_i_key" boolean,
      ADD COLUMN IF NOT EXISTS "api_key" varchar,
      ADD COLUMN IF NOT EXISTS "api_key_index" varchar;
  `)
}

// O valor do enum fica (o Postgres não remove valor de enum). Apague o usuário
// publicador antes de voltar o código: sem este filtro ele teria acesso total.
export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "users"
      DROP COLUMN IF EXISTS "enable_a_p_i_key",
      DROP COLUMN IF EXISTS "api_key",
      DROP COLUMN IF EXISTS "api_key_index";
  `)
}
