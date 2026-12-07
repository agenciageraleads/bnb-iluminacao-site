import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import Users from './src/collections/Users'
import Products from './src/collections/Products'
import Categories from './src/collections/Categories'
import Media from './src/collections/Media'
import Blog from './src/collections/Blog'
import Regions from './src/collections/Regions'
import Representatives from './src/collections/Representatives'
import Clients from './src/collections/Clients'
import Projects from './src/collections/Projects'
import { Catalogs, CatalogLeads } from './src/collections/Catalogs'
import { restrictPublicador } from './src/access/publicador'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
    admin: {
        user: 'users',
    },
    collections: [
        Users,
        Products,
        Categories,
        Media,
        Blog,
        Regions,
        Representatives,
        Clients,
        Projects,
        Catalogs,
        CatalogLeads,
    ],
    editor: lexicalEditor({}),
    sharp,
    secret: (() => {
        const s = process.env.PAYLOAD_SECRET
        if (!s) throw new Error('PAYLOAD_SECRET environment variable is required')
        return s
    })(),
    typescript: {
        outputFile: path.resolve(dirname, 'payload-types.ts'),
    },
    db: postgresAdapter({
        pool: {
            connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL || '',
        },
        push: process.env.PAYLOAD_NO_PUSH !== 'true', // Default to true, but disable if PAYLOAD_NO_PUSH=true
    }),
}).then(restrictPublicador)
