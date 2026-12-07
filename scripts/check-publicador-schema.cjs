// Read-only gate. Safe to pipe into the running container's Node process.
const { Client } = require('pg')
const migrationName = '20261207_180000_add_publicador_role'

async function main() {
    const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL
    if (!connectionString) throw new Error('Database connection not configured')
    const client = new Client({ connectionString })
    await client.connect()
    try {
        await client.query('BEGIN READ ONLY')
        const { rows } = await client.query(`SELECT
            (SELECT count(*) FROM information_schema.columns WHERE table_schema='public' AND table_name='users'
                AND column_name IN ('enable_a_p_i_key','api_key','api_key_index'))::int AS columns,
            EXISTS(SELECT 1 FROM pg_enum e JOIN pg_type t ON t.oid=e.enumtypid
                WHERE t.typname='enum_users_role' AND e.enumlabel='publicador') AS role_ready`)
        if (rows[0].columns !== 3 || !rows[0].role_ready) throw new Error('Publicador migration missing. Apply the reviewed migration before rollout.')
        const applied = await client.query('SELECT 1 FROM public.payload_migrations WHERE name=$1', [migrationName])
        if (!applied.rowCount) throw new Error('Publicador migration is not registered. Refusing rollout.')
        await client.query('COMMIT')
        console.log('Publicador schema/migration gate passed (read-only).')
    } finally {
        await client.end()
    }
}

main().catch(error => {
    console.error(error instanceof Error && /Publicador/.test(error.message) ? error.message : 'Publicador schema gate failed; inspect database connectivity privately.')
    process.exitCode = 1
})
