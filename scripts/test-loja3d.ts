import assert from 'node:assert/strict'
import { normalizarNome, validarItem, precoItem, prazoDiasUteis, descricaoItem, type ItemCarrinho } from '../src/lib/loja3d/catalogo'
import { ufDoCep, calcularFrete } from '../src/lib/loja3d/frete'
import { montarPedido, confirmarPagamento, type Pedido } from '../src/lib/loja3d/pedido'
import { salvarPedido, buscarPedido, marcarPago } from '../src/lib/loja3d/pedidos-db'
import { criarLink, conferirPagamento } from '../src/lib/loja3d/infinitepay'
import { emailLucas, emailComprador } from '../src/lib/loja3d/avisos'

// ── Tarefa 1: catálogo e regras do kit ──────────────────────────
assert.deepEqual(normalizarNome('  João '), { ok: true, nome: 'João' })
assert.deepEqual(normalizarNome('Ana-Clara'), { ok: true, nome: 'Ana-Clara' })
assert.equal(normalizarNome('Maria Eduarda S').ok, false)
assert.equal(normalizarNome('Léo 🥋').ok, false)
assert.equal(normalizarNome('   ').ok, false)

const kit = (x: Partial<ItemCarrinho>): ItemCarrinho => ({ produto: 'kit-kimono', arte: 'karate', corKimono: 'branco', faixa: 'preto', nome: 'Davi', quantidade: 1, ...x })
assert.equal(validarItem(kit({ faixa: 'roxo' })).ok, false, 'karatê não tem faixa roxa')
assert.equal(validarItem(kit({ corKimono: 'azul' })).ok, false, 'karatê só kimono branco')
assert.equal(validarItem(kit({ arte: 'jiujitsu-infantil', faixa: 'cinza' })).ok, true)
assert.equal(validarItem(kit({ arte: 'jiujitsu-adulto', corKimono: 'azul', faixa: 'roxo' })).ok, true)
assert.equal(validarItem(kit({ nome: undefined })).ok, false, 'kit exige nome')
assert.equal(validarItem(kit({ quantidade: 0 })).ok, false)
assert.equal(validarItem(kit({ quantidade: 6 })).ok, false)
assert.equal(validarItem(kit({ quantidade: 1.5 })).ok, false)
assert.equal(validarItem({ produto: 'faixa-avulsa', arte: 'karate', faixa: 'verde', quantidade: 1 }).ok, true)
assert.equal(validarItem({ produto: 'faixa-avulsa', quantidade: 1 }).ok, false)
assert.equal(validarItem({ produto: 'expositor-faixas', quantidade: 1 }).ok, true)
assert.equal(validarItem({ produto: 'outro' as never, quantidade: 1 }).ok, false)

assert.equal(precoItem(kit({ quantidade: 2 })), 19980)
assert.equal(prazoDiasUteis([kit({ faixa: 'preto' })]), 3)
assert.equal(prazoDiasUteis([kit({ arte: 'jiujitsu-adulto', faixa: 'roxo' })]), 7)
assert.equal(descricaoItem(kit({ arte: 'jiujitsu-adulto', corKimono: 'azul', faixa: 'roxo', nome: 'João' })), 'Kit kimono jiu-jitsu adulto, kimono azul, faixa roxa, nome "João"')

// combo: preço e expositor seguem a arte marcial; faixas do expositor entram como itens separados
const combo = (x: Partial<ItemCarrinho>) => kit({ produto: 'combo-kimono', ...x })
assert.equal(precoItem(combo({})), 21990)
assert.equal(precoItem(combo({ arte: 'jiujitsu-adulto', faixa: 'roxo', quantidade: 2 })), 39980)
assert.equal(validarItem(combo({ nome: '' })).ok, false, 'combo exige nome')
assert.equal(validarItem(combo({ faixa: 'roxo' })).ok, false, 'combo de karatê não tem faixa roxa')
assert.equal(prazoDiasUteis([combo({ arte: 'jiujitsu-adulto', faixa: 'roxo' })]), 7)
assert.equal(descricaoItem(combo({ arte: 'jiujitsu-adulto', faixa: 'azul', nome: 'Ana' })), 'Combo jiu-jitsu adulto com expositor de 5 faixas, kimono branco, faixa azul, nome "Ana"')

// ── Tarefa 2: frete ─────────────────────────────────────────────
assert.equal(ufDoCep('74000-000'), 'GO')
assert.equal(ufDoCep('01310100'), 'SP')
assert.equal(ufDoCep('69000000'), 'AM')
assert.equal(ufDoCep('70040010'), 'DF')
assert.equal(ufDoCep('1234567'), null)
assert.equal(ufDoCep('abcdefgh'), null)
assert.deepEqual(calcularFrete({ tipo: 'retirada' }), { ok: true, centavos: 0, regiao: 'Retirada na fábrica (Goiânia)', prazoExtraDiasUteis: 0 })
const sp = calcularFrete({ tipo: 'envio', cep: '01310-100' })
assert.equal(sp.ok && sp.centavos, 2990)
assert.equal(calcularFrete({ tipo: 'envio', cep: '123' }).ok, false)


// ── Tarefa 3: pedido, InfinitePay e webhook ─────────────────────
const comprador = { nome: 'Ana Souza', email: 'ana@exemplo.com', whatsapp: '(62) 99999-0000', endereco: { cep: '', rua: 'Rua 1', numero: '10', bairro: 'Centro', cidade: 'São Paulo', uf: '' } }
const adulterado = { ...kit({}), precoCentavos: 100 } as unknown as ItemCarrinho
const m = montarPedido([adulterado], { tipo: 'envio', cep: '01310-100' }, comprador, 'B3D-TESTE001')
assert.ok(m.ok)
const pedido = (m as { pedido: Pedido }).pedido
assert.equal(pedido.totalCentavos, 9990 + 2990, 'preço do navegador é ignorado')
assert.equal(pedido.comprador.endereco?.uf, 'SP')
assert.equal(pedido.comprador.whatsapp, '62999990000')
assert.equal(pedido.prazoDiasUteis, 3 + 5)
assert.equal((pedido.itens[0] as Record<string, unknown>).precoCentavos, undefined)
assert.equal(montarPedido([], { tipo: 'retirada' }, comprador).ok, false)
assert.equal(montarPedido([kit({})], { tipo: 'retirada' }, { ...comprador, email: 'ana' }).ok, false)
assert.equal(montarPedido([kit({})], { tipo: 'envio', cep: '01310-100' }, { ...comprador, endereco: undefined }).ok, false)
const retirada = montarPedido([kit({})], { tipo: 'retirada' }, { ...comprador, endereco: undefined })
assert.ok(retirada.ok && retirada.pedido.totalCentavos === 9990 && !retirada.pedido.comprador.endereco)

// link: preço em centavos, handle, frete como item, retorno e webhook no site
let enviado: Record<string, any> = {}
const fetchLink = (async (_url: string, init: RequestInit) => { enviado = JSON.parse(String(init.body)); return new Response(JSON.stringify({ url: 'https://checkout.infinitepay.io/x' }), { status: 200 }) }) as typeof fetch
assert.equal(await criarLink(pedido, { handle: 'bb3d', baseUrl: 'https://bebiluminacao.com.br', fetch: fetchLink }), 'https://checkout.infinitepay.io/x')
assert.equal(enviado.handle, 'bb3d')
assert.deepEqual(enviado.items.map((i: { price: number }) => i.price), [9990, 2990])

// combo de karatê com faixas extras: a soma cobrada é igual ao total do pedido
const pc = montarPedido([combo({}), { produto: 'faixa-avulsa', arte: 'karate', faixa: 'verde', quantidade: 1 }], { tipo: 'envio', cep: '01310-100' }, comprador)
assert.ok(pc.ok)
const pedidoCombo = (pc as { pedido: Pedido }).pedido
assert.equal(pedidoCombo.totalCentavos, 21990 + 1990 + 2990)
await criarLink(pedidoCombo, { handle: 'bb3d', baseUrl: 'https://bebiluminacao.com.br', fetch: fetchLink })
assert.equal(enviado.items.reduce((s: number, i: { price: number; quantity: number }) => s + i.price * i.quantity, 0), pedidoCombo.totalCentavos)
assert.equal(enviado.redirect_url, 'https://bebiluminacao.com.br/3d/pedido')
assert.equal(enviado.webhook_url, 'https://bebiluminacao.com.br/api/loja3d/webhook')
assert.equal(enviado.customer.phone_number, '+5562999990000')
assert.equal(enviado.address.state, 'SP')

// payment_check: paid só com success e paid verdadeiros
const resp = (d: unknown) => (async () => new Response(JSON.stringify(d), { status: 200 })) as unknown as typeof fetch
assert.deepEqual(await conferirPagamento({ orderNsu: 'x', transacao: 't', slug: 's' }, { handle: 'h', fetch: resp({ success: true, paid: true, paid_amount: 12980, capture_method: 'pix' }) }), { pago: true, pagoCentavos: 12980, metodo: 'pix' })
assert.equal((await conferirPagamento({ orderNsu: 'x', transacao: 't', slug: 's' }, { handle: 'h', fetch: resp({ success: false, paid: true }) })).pago, false)

// banco (PGlite) + confirmação
const { PGlite } = await import('@electric-sql/pglite')
const pg = new PGlite()
await salvarPedido(pg, pedido)
assert.equal((await buscarPedido(pg, 'B3D-TESTE001'))?.status, 'aguardando')
let avisos = 0
const deps = (c: { pago: boolean; pagoCentavos: number }) => ({
  buscar: (n: string) => buscarPedido(pg, n),
  conferir: async () => ({ ...c, metodo: 'pix' }),
  marcarPago: (n: string, x: { transacao: string; pagoCentavos: number; metodo: string }) => marcarPago(pg, n, x),
  avisar: async () => { avisos++ },
})
const q = { orderNsu: 'B3D-TESTE001', transacao: 'T1', slug: 'S1' }
assert.equal(await confirmarPagamento({ orderNsu: 'B3D-TESTE001' }, deps({ pago: true, pagoCentavos: 12980 })), 'invalido')
assert.equal(await confirmarPagamento({ ...q, orderNsu: 'B3D-NAOEXISTE' }, deps({ pago: true, pagoCentavos: 12980 })), 'nao-encontrado')
assert.equal(await confirmarPagamento(q, deps({ pago: false, pagoCentavos: 0 })), 'nao-pago', 'webhook falso não libera')
assert.equal(await confirmarPagamento(q, deps({ pago: true, pagoCentavos: 5000 })), 'nao-pago', 'pago a menos não libera')
assert.equal((await buscarPedido(pg, 'B3D-TESTE001'))?.status, 'aguardando')
assert.equal(await confirmarPagamento(q, deps({ pago: true, pagoCentavos: 12980 })), 'pago')
assert.equal(await confirmarPagamento(q, deps({ pago: true, pagoCentavos: 12980 })), 'ja-pago')
assert.equal(avisos, 1, 'aviso repetido não manda e-mail de novo')
const pago = await buscarPedido(pg, 'B3D-TESTE001')
assert.equal(pago?.status, 'pago'); assert.equal(pago?.pagoCentavos, 12980); assert.equal(pago?.metodo, 'pix')

// e-mails escapam HTML e levam o essencial
const mal = { ...pago!, comprador: { ...pago!.comprador, nome: '<script>x</script> Silva' } }
assert.ok(!emailLucas(mal).html.includes('<script>'))
assert.ok(emailLucas(pago!).html.includes('nome &quot;Davi&quot;'))
assert.ok(emailComprador(pago!).html.includes('8 dias úteis'))

console.log('loja3d: catálogo, frete, pedido e webhook ok')
