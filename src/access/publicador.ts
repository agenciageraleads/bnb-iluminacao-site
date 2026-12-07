// Perfil `publicador`: conta de máquina (chave de API) para a rotina diária do blog.
//
// Regra: NEGADO por padrão. A restrição é aplicada sobre a configuração já
// montada pelo Payload, para alcançar também as coleções internas (preferences,
// locked-documents, migrations) e qualquer coleção ou global criada no futuro.
// Anônimo, admin, editor e a Local API (motor de blog) seguem as regras originais.
import { APIError, Forbidden } from 'payload'
import type { PayloadRequest, SanitizedConfig } from 'payload'

export const PUBLICADOR = 'publicador'

export const isPublicador = (req?: Pick<PayloadRequest, 'user'> | null): boolean =>
    (req?.user as { role?: string } | null | undefined)?.role === PUBLICADOR

type Rule = boolean | Record<string, unknown>

// Tudo o que não está aqui é `false`.
const ALLOWED: Record<string, Partial<Record<string, Rule>>> = {
    blog: { read: true, create: true, update: { status: { equals: 'draft' } } },
    media: { read: true, create: true },
}

const COLLECTION_OPERATIONS = ['create', 'read', 'update', 'delete', 'unlock', 'readVersions']
const GLOBAL_OPERATIONS = ['read', 'update', 'readVersions']

const reject = (message: string): never => {
    throw new APIError(`Publicador: ${message}`, 400, undefined, true)
}

// ── Conteúdo do blog ────────────────────────────────────────────────
// `bodyHtml` é renderizado sem escape no site, no mesmo domínio do painel. Sem
// este filtro, uma chave vazada plantaria script que age com a sessão do admin.
const ALLOWED_TAGS: Record<string, string[]> = {
    a: ['href', 'title'],
    b: [], blockquote: [], br: [], code: [], em: [], h2: [], h3: [], h4: [], h5: [], h6: [], hr: [], i: [],
    img: ['src', 'alt', 'title'],
    li: [], ol: ['start'], p: [], pre: [], strong: [], sub: [], sup: [],
    table: [], tbody: [], td: ['style'], th: ['style'], thead: [], tr: [], ul: [],
}
const SAFE_URL = /^(https:\/\/|http:\/\/|mailto:|tel:|\/|#)/i
const SAFE_STYLE = /^text-align:\s*(left|center|right);?$/
const TAG = /^<(\/?)([a-z][a-z0-9]*)((?:\s+[a-z-]+="[^"<>]*")*)\s*\/?>/

export function assertSafeHtml(html: string): void {
    for (let at = html.indexOf('<'); at !== -1; at = html.indexOf('<', at + 1)) {
        const match = TAG.exec(html.slice(at))
        if (!match) reject(`HTML não permitido perto de "${html.slice(at, at + 40)}"`)
        const [, closing, tag, attributes] = match!
        if (!Object.hasOwn(ALLOWED_TAGS, tag)) reject(`tag <${tag}> não permitida`)
        if (closing && attributes) reject(`atributo em tag de fechamento </${tag}>`)
        for (const [, name, value] of attributes.matchAll(/([a-z-]+)="([^"]*)"/g)) {
            if (!ALLOWED_TAGS[tag].includes(name)) reject(`atributo "${name}" não permitido em <${tag}>`)
            if ((name === 'href' || name === 'src') && !SAFE_URL.test(value)) reject(`endereço não permitido em ${name}`)
            if (name === 'style' && !SAFE_STYLE.test(value)) reject('style só aceita text-align')
        }
    }
}

function assertSafePost(data: Record<string, any>, operation: 'create' | 'update'): void {
    const allowedStatus = operation === 'create' ? ['draft'] : ['draft', 'published']
    if (data.status !== undefined && !allowedStatus.includes(data.status)) {
        reject(operation === 'create' ? 'post novo nasce como rascunho' : 'status permitido: draft ou published')
    }
    if (data.bodyHtml != null) {
        if (typeof data.bodyHtml !== 'string') reject('bodyHtml deve ser texto')
        assertSafeHtml(data.bodyHtml)
    }
    const links = [data.cta?.url, ...(Array.isArray(data.sources) ? data.sources.map((s: any) => s?.url) : [])]
    for (const link of links) {
        if (link && !SAFE_URL.test(String(link))) reject('link de CTA ou fonte não permitido')
    }
}

// ── Imagem ──────────────────────────────────────────────────────────
// Só foto. SVG e PDF ficam de fora: SVG executa script no domínio do site.
const IMAGE_TYPES: Record<string, { name: RegExp; magic: (b: Buffer) => boolean }> = {
    'image/jpeg': { name: /\.jpe?g$/i, magic: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
    'image/png': { name: /\.png$/i, magic: (b) => b.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')) },
    'image/webp': { name: /\.webp$/i, magic: (b) => b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP' },
}

function assertImageUpload(req: PayloadRequest): void {
    const file = req.file
    // Sem arquivo, o Payload buscaria a imagem na `url` informada nos dados.
    if (!file?.data?.length) return void reject('envie o arquivo da imagem')
    const type = IMAGE_TYPES[file.mimetype]
    if (!type || !type.name.test(file.name) || !type.magic(file.data)) reject('só JPEG, PNG ou WEBP')
}

// ── Aplicação ───────────────────────────────────────────────────────
const guard = (original: any, rule: Rule) => (args: any) => {
    if (isPublicador(args.req)) return rule
    // Sem regra original o Payload libera qualquer usuário autenticado.
    return original ? original(args) : Boolean(args.req.user)
}

export function restrictPublicador(config: SanitizedConfig): SanitizedConfig {
    for (const collection of config.collections) {
        const access = collection.access as Record<string, any>
        for (const operation of COLLECTION_OPERATIONS) {
            access[operation] = guard(access[operation], ALLOWED[collection.slug]?.[operation] ?? false)
        }

        // Painel administrativo (/admin).
        if (collection.auth && collection.slug === config.admin.user) {
            const original = access.admin
            access.admin = (args: any) => !isPublicador(args.req) && (original ? original(args) : true)
        }

        // Endpoints próprios de preferences gravam sem consultar `access`.
        if (collection.slug === 'payload-preferences' && Array.isArray(collection.endpoints)) {
            collection.endpoints = collection.endpoints.map((endpoint) => ({
                ...endpoint,
                handler: (req: PayloadRequest) => {
                    if (isPublicador(req)) throw new Forbidden(req.t)
                    return endpoint.handler(req)
                },
            }))
        }

        // Duplicar copia campos e arquivos sem passar pelos filtros abaixo.
        collection.hooks.beforeOperation = [
            ...(collection.hooks.beforeOperation ?? []),
            ({ args, operation, req }) => {
                if (!isPublicador(req)) return args
                if ((args as { duplicateFromID?: unknown }).duplicateFromID) throw new Forbidden(req.t)
                if (collection.slug === 'media' && operation === 'create') assertImageUpload(req)
                return args
            },
        ]

        if (collection.slug === 'blog') {
            collection.hooks.beforeChange = [
                ...(collection.hooks.beforeChange ?? []),
                ({ data, operation, req }) => {
                    if (isPublicador(req)) assertSafePost(data, operation)
                    return data
                },
            ]
        }
    }

    for (const global of config.globals ?? []) {
        const access = global.access as Record<string, any>
        for (const operation of GLOBAL_OPERATIONS) access[operation] = guard(access[operation], false)
    }

    return config
}
