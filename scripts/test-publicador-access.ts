// Prova, pela API REST do Payload, o que o perfil `publicador` pode e não pode.
// Usa um Postgres local descartável: TEST_PUBLICADOR_DATABASE_URL=.../publicador_test
// (o banco é APAGADO e recriado a cada execução).
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import pg from 'pg'
import sharp from 'sharp'
import { getPayload, handleEndpoints } from 'payload'

const databaseUrl = process.env.TEST_PUBLICADOR_DATABASE_URL
assert.ok(databaseUrl, 'Defina TEST_PUBLICADOR_DATABASE_URL')
const url = new URL(databaseUrl)
assert.ok(['localhost', '127.0.0.1'].includes(url.hostname), 'Só banco local descartável')
assert.equal(url.pathname, '/publicador_test')

const maintenance = new pg.Client({ connectionString: Object.assign(new URL(databaseUrl), { pathname: '/postgres' }).toString() })
await maintenance.connect()
await maintenance.query('DROP DATABASE IF EXISTS publicador_test WITH (FORCE)')
await maintenance.query('CREATE DATABASE publicador_test')
await maintenance.end()

process.env.DATABASE_URL = databaseUrl
process.env.PAYLOAD_SECRET = randomUUID()
delete process.env.PAYLOAD_NO_PUSH

const config = await (await import('../payload.config')).default
const mediaDir = fs.mkdtempSync(path.join(os.tmpdir(), 'publicador-media-'))
;(config.collections.find((c) => c.slug === 'media')!.upload as { staticDir: string }).staticDir = mediaDir
const payload = await getPayload({ config })

// ── Contas ──────────────────────────────────────────────────────────
const password = randomUUID()
const apiKey = randomUUID()
const account = (role: string, extra = {}) =>
    payload.create({ collection: 'users', data: { email: `${role}@teste.local`, name: role, password, role, ...extra } as never })
await account('admin')
await account('editor')
const publicador = await account('publicador', { enableAPIKey: true, apiKey })

type Body = Record<string, unknown> | FormData
async function call(auth: string | null, method: string, route: string, body?: Body) {
    const headers = new Headers()
    if (auth) headers.set('Authorization', auth)
    if (body && !(body instanceof FormData)) headers.set('Content-Type', 'application/json')
    const request = new Request(`http://localhost/api${route}`, {
        method, headers, body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
    })
    const response = await handleEndpoints({ config, request })
    const text = await response.text()
    let json: any = null
    try { json = JSON.parse(text) } catch { /* resposta não-JSON */ }
    return { status: response.status, json }
}
const login = async (role: string) =>
    `JWT ${(await call(null, 'POST', '/users/login', { email: `${role}@teste.local`, password })).json.token}`

const bot = `users API-Key ${apiKey}`
const admin = await login('admin')
const editor = await login('editor')
const botSession = await login('publicador')

let checks = 0
function expect(result: { status: number; json: any }, allowed: number[], label: string) {
    checks++
    assert.ok(allowed.includes(result.status), `${label}: HTTP ${result.status} ${JSON.stringify(result.json)}`)
    return result.json
}
const ok = [200, 201]
const denied = [401, 403, 404]
const count = async (collection: string) => (await payload.count({ collection: collection as never })).totalDocs

const jpeg = await sharp({ create: { width: 800, height: 600, channels: 3, background: '#FFDE00' } }).jpeg().toBuffer()
const upload = (name: string, type: string, data: Buffer, extra = {}) => {
    const form = new FormData()
    form.set('file', new Blob([new Uint8Array(data)], { type }), name)
    form.set('_payload', JSON.stringify({ alt: 'Poste', ...extra }))
    return form
}

// ── O que PODE ──────────────────────────────────────────────────────
const media = expect(await call(bot, 'POST', '/media', upload('capa.jpg', 'image/jpeg', jpeg)), ok, 'enviar imagem').doc
const html = '<h2>Título</h2>\n<p>Texto com <a href="https://wa.me/5562000000000">link</a> e a &lt; b.</p>\n<table>\n<thead>\n<tr>\n<th style="text-align: left;">A</th>\n</tr>\n</thead>\n</table>\n<hr />'
const post = expect(await call(bot, 'POST', '/blog', {
    title: 'Post', slug: 'post', status: 'draft', summary: 'Resumo', bodyHtml: html, featuredImage: media.id,
    faqs: [{ question: 'P?', answer: 'R.' }], cta: { label: 'Orçar', url: 'https://wa.me/5562000000000' },
    qualityAudit: { reviewedBy: 'autopilot (sem revisão humana)' },
}), ok, 'criar rascunho').doc
assert.equal(post.status, 'draft')
expect(await call(bot, 'POST', '/blog', { title: 'Sem status', slug: 'sem-status' }), ok, 'criar sem status nasce rascunho')
expect(await call(bot, 'GET', '/blog?where[slug][equals]=post&depth=0'), ok, 'achar por slug')
expect(await call(bot, 'PATCH', `/blog/${post.id}`, { title: 'Post revisado' }), ok, 'atualizar rascunho')
const published = expect(await call(bot, 'PATCH', `/blog/${post.id}`, { status: 'published' }), ok, 'publicar').doc
assert.equal(published.status, 'published')
expect(await call(null, 'GET', `/blog/${post.id}`), ok, 'público lê o publicado')

// ── O que NÃO PODE no blog e na mídia ───────────────────────────────
const draft = (await payload.create({ collection: 'blog', data: { title: 'Rascunho', slug: 'rascunho', status: 'draft' } as never })) as any
const inReview = (await payload.create({ collection: 'blog', data: { title: 'Revisão', slug: 'revisao', status: 'ai_review' } as never })) as any
const [blogs, medias] = [await count('blog'), await count('media')]

expect(await call(bot, 'PATCH', `/blog/${post.id}`, { title: 'x' }), denied, 'editar publicado')
expect(await call(bot, 'PATCH', `/blog/${post.id}`, { status: 'draft' }), denied, 'despublicar')
expect(await call(bot, 'PATCH', `/blog/${inReview.id}`, { status: 'published' }), denied, 'publicar post em revisão do motor')
await call(bot, 'PATCH', '/blog?where[id][exists]=true', { title: 'lote' })
assert.equal((await payload.findByID({ collection: 'blog', id: post.id })).title, 'Post revisado', 'lote não toca publicado')
assert.equal((await payload.findByID({ collection: 'blog', id: inReview.id })).title, 'Revisão', 'lote não toca revisão')
expect(await call(bot, 'DELETE', `/blog/${draft.id}`), denied, 'apagar rascunho')
expect(await call(bot, 'DELETE', `/blog/${post.id}`), denied, 'apagar publicado')
expect(await call(bot, 'DELETE', '/blog?where[id][exists]=true'), denied, 'apagar blog em lote')
expect(await call(bot, 'POST', '/blog', { title: 'x', slug: 'direto', status: 'published' }), [400], 'criar já publicado')
expect(await call(bot, 'PATCH', `/blog/${draft.id}`, { status: 'ai_review' }), [400], 'status ai_review')
expect(await call(bot, 'POST', `/blog/${post.id}/duplicate`), denied, 'duplicar post')
for (const bodyHtml of [
    '<script>alert(1)</script>', '<img src="/a.png" onerror="alert(1)">', '<a href="javascript:alert(1)">x</a>',
    '<a href="javascript&#58;alert(1)">x</a>', '<iframe src="https://exemplo.com"></iframe>', '<svg/onload=alert(1)>',
    '<p style="position:fixed">x</p>', '<!-- x --><p>y</p>', '<p onclick=alert(1)>x</p>', '<ScRiPt>x</ScRiPt>',
]) {
    expect(await call(bot, 'PATCH', `/blog/${draft.id}`, { bodyHtml }), [400], `HTML ${bodyHtml}`)
}
expect(await call(bot, 'PATCH', `/blog/${draft.id}`, { cta: { label: 'x', url: 'javascript:alert(1)' } }), [400], 'CTA javascript:')
expect(await call(bot, 'PATCH', `/blog/${draft.id}`, { sources: [{ label: 'x', url: 'data:text/html,x' }] }), [400], 'fonte data:')

expect(await call(bot, 'PATCH', `/media/${media.id}`, { alt: 'x' }), denied, 'editar imagem')
expect(await call(bot, 'PATCH', `/media/${media.id}`, upload('capa.jpg', 'image/jpeg', jpeg)), denied, 'substituir arquivo')
expect(await call(bot, 'DELETE', `/media/${media.id}`), denied, 'apagar imagem')
expect(await call(bot, 'DELETE', '/media?where[id][exists]=true'), denied, 'apagar mídia em lote')
expect(await call(bot, 'POST', `/media/${media.id}/duplicate`), [400, ...denied], 'duplicar imagem')
const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>')
expect(await call(bot, 'POST', '/media', upload('x.svg', 'image/svg+xml', svg)), [400], 'SVG')
expect(await call(bot, 'POST', '/media', upload('x.png', 'image/png', svg)), [400], 'SVG disfarçado de PNG')
expect(await call(bot, 'POST', '/media', upload('x.pdf', 'application/pdf', Buffer.from('%PDF-1.4'))), [400], 'PDF')
expect(await call(bot, 'POST', '/media', upload('x.html', 'image/jpeg', jpeg)), [400], 'extensão .html')
expect(await call(bot, 'POST', '/media', { alt: 'x', filename: 'x.jpg', url: 'https://exemplo.com/x.jpg' }), [400], 'imagem por URL')
expect(await call(bot, 'GET', '/media/paste-url?src=https://exemplo.com/x.jpg'), [400, ...denied], 'paste-url')
assert.deepEqual([await count('blog'), await count('media')], [blogs, medias], 'nada criado nem apagado nas negativas')

// ── O que NÃO PODE: todas as outras coleções, inclusive internas ────
const lead = await payload.create({ collection: 'catalog-leads', data: { name: 'L', email: 'l@teste.local', phone: '1', company: 'C', companyCnpj: '1' } })
const others = config.collections.map((c) => c.slug).filter((slug) => slug !== 'blog' && slug !== 'media')
for (const required of ['users', 'catalog-leads', 'products', 'representatives', 'payload-preferences', 'payload-locked-documents', 'payload-migrations']) {
    assert.ok(others.includes(required), required)
}
const targetId: Record<string, number | string> = { users: publicador.id, 'catalog-leads': lead.id }
for (const auth of [bot, botSession]) {
    for (const slug of others) {
        const id = targetId[slug] ?? 1
        const before = await count(slug)
        // payload-preferences troca /:id por /:key, coberto abaixo.
        const routes: [string, string, Body?][] = [
            ['GET', `/${slug}`], ['GET', `/${slug}/count`], ['POST', `/${slug}`, { name: 'x' }],
            ['PATCH', `/${slug}?where[id][exists]=true`, { name: 'x' }], ['DELETE', `/${slug}?where[id][exists]=true`],
            ...(slug === 'payload-preferences' ? [] : [['GET', `/${slug}/${id}`], ['PATCH', `/${slug}/${id}`, { name: 'x' }], ['DELETE', `/${slug}/${id}`]] as [string, string, Body?][]),
        ]
        // payload-migrations não tem endpoints REST (501 para todo mundo).
        const refused = slug === 'payload-migrations' ? [...denied, 501] : denied
        for (const [method, route, body] of routes) expect(await call(auth, method, route, body), refused, `${method} ${route}`)
        assert.equal(await count(slug), before, `${slug} intacta`)
    }
    for (const method of ['GET', 'DELETE', 'POST']) {
        expect(await call(auth, method, '/payload-preferences/chave', method === 'POST' ? { value: 1 } : undefined), denied, `preferences ${method}`)
    }
    expect(await call(auth, 'PATCH', `/users/${publicador.id}`, { role: 'admin' }), denied, 'virar admin')
    expect(await call(auth, 'POST', '/users/unlock', { email: 'admin@teste.local' }), denied, 'destravar usuário')
    const permissions = expect(await call(auth, 'GET', '/access'), ok, 'mapa de permissões')
    assert.ok(!permissions.canAccessAdmin, 'sem painel /admin')
}
assert.equal(((await payload.findByID({ collection: 'users', id: publicador.id })) as any).role, 'publicador')
expect(await call('users API-Key errada', 'POST', '/blog', { title: 'x', slug: 'errada' }), denied, 'chave errada')

// ── Nada muda para os demais ────────────────────────────────────────
for (const [name, auth] of [['admin', admin], ['editor', editor]] as const) {
    const permissions = expect(await call(auth, 'GET', '/access'), ok, `${name}: permissões`)
    assert.ok(permissions.canAccessAdmin, `${name}: painel`)
    expect(await call(auth, 'GET', '/users'), ok, `${name}: lê usuários`)
    expect(await call(auth, 'GET', '/catalog-leads'), ok, `${name}: lê leads`)
    const category = expect(await call(auth, 'POST', '/categories', { name, slug: name }), ok, `${name}: cria categoria`).doc
    expect(await call(auth, 'DELETE', `/categories/${category.id}`), ok, `${name}: apaga categoria`)
    const own = expect(await call(auth, 'POST', '/blog', { title: name, slug: `p-${name}`, status: 'published', bodyHtml: '<div class="x">livre</div>' }), ok, `${name}: publica direto`).doc
    expect(await call(auth, 'PATCH', `/blog/${own.id}`, { status: 'draft' }), ok, `${name}: despublica`)
    expect(await call(auth, 'POST', `/blog/${own.id}/duplicate`, {}), [200, 201, 400], `${name}: duplicar não é barrado por permissão`)
    expect(await call(auth, 'DELETE', `/blog/${own.id}`), ok, `${name}: apaga post`)
    expect(await call(auth, 'POST', '/payload-preferences/chave', { value: 1 }), ok, `${name}: preferências`)
    const file = expect(await call(auth, 'POST', '/media', upload('logo.svg', 'image/svg+xml', Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>'))), ok, `${name}: envia SVG`).doc
    expect(await call(auth, 'DELETE', `/media/${file.id}`), ok, `${name}: apaga mídia`)
}
const me = expect(await call(admin, 'GET', '/users/me'), ok, 'admin me').user
expect(await call(admin, 'PATCH', `/users/${me.id}`, { enableAPIKey: true, apiKey: randomUUID() }), [400], 'admin com chave de API')
expect(await call(admin, 'PATCH', `/users/${publicador.id}`, { role: 'admin' }), [400], 'promover publicador mantendo a chave')
expect(await call(null, 'GET', '/blog'), ok, 'anônimo lê blog')
expect(await call(null, 'POST', '/blog', { title: 'x', slug: 'anon' }), denied, 'anônimo não grava blog')
expect(await call(null, 'POST', '/catalog-leads', { name: 'A', email: 'a@teste.local', phone: '1', company: 'C', companyCnpj: '1' }), ok, 'anônimo envia lead')
expect(await call(null, 'GET', '/users'), denied, 'anônimo não lê usuários')
// Motor de blog: Local API sem usuário continua livre (inclusive publicar direto).
await payload.create({ collection: 'blog', data: { title: 'Motor', slug: 'motor', status: 'published', bodyHtml: '<div>motor</div>' } as never })

fs.rmSync(mediaDir, { recursive: true, force: true })
console.log(`Publicador access OK: ${checks} chamadas REST conferidas; coleções negadas: ${others.join(', ')}.`)
process.exit(0)
