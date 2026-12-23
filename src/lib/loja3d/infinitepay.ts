// InfinitePay Checkout Integrado (doc: infinitepay.io/checkout-documentacao, lida em 23/12/2026).
// O link é criado só com a InfiniteTag (handle). O webhook não tem assinatura: o pagamento
// é sempre conferido no payment_check antes de liberar o pedido.
import { descricaoItem, PRODUTOS } from './catalogo'
import type { Conferencia, Pedido } from './pedido'

const API = 'https://api.checkout.infinitepay.io'
type Fetch = typeof fetch

export function corpoDoLink(p: Pedido, handle: string, baseUrl: string) {
  const items = p.itens.map(i => ({ quantity: i.quantidade, price: PRODUTOS[i.produto].centavos, description: descricaoItem(i).slice(0, 120) }))
  if (p.freteCentavos > 0) items.push({ quantity: 1, price: p.freteCentavos, description: `Frete ${p.regiao}` })
  const e = p.comprador.endereco
  return {
    handle,
    order_nsu: p.orderNsu,
    items,
    redirect_url: `${baseUrl}/3d/pedido`,
    webhook_url: `${baseUrl}/api/loja3d/webhook`,
    customer: { name: p.comprador.nome, email: p.comprador.email, phone_number: `+55${p.comprador.whatsapp.replace(/^55/, '')}` },
    ...(e ? { address: { cep: e.cep, street: e.rua, number: e.numero, neighborhood: e.bairro, city: e.cidade, state: e.uf, complement: e.complemento } } : {}),
  }
}

export async function criarLink(p: Pedido, o: { handle: string; baseUrl: string; fetch?: Fetch }): Promise<string> {
  const r = await (o.fetch ?? fetch)(`${API}/links`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpoDoLink(p, o.handle, o.baseUrl)),
    signal: AbortSignal.timeout(15000),
  })
  const d = (await r.json().catch(() => ({}))) as { url?: string }
  if (!r.ok || !d.url) throw new Error(`InfinitePay links ${r.status}: ${JSON.stringify(d).slice(0, 300)}`)
  return d.url
}

export async function conferirPagamento(q: { orderNsu: string; transacao: string; slug: string }, o: { handle: string; fetch?: Fetch }): Promise<Conferencia> {
  const r = await (o.fetch ?? fetch)(`${API}/payment_check`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ handle: o.handle, order_nsu: q.orderNsu, transaction_nsu: q.transacao, slug: q.slug }),
    signal: AbortSignal.timeout(10000),
  })
  const d = (await r.json().catch(() => ({}))) as { success?: boolean; paid?: boolean; paid_amount?: number; capture_method?: string }
  const pago = r.ok && d.success === true && d.paid === true
  return { pago, pagoCentavos: pago ? Number(d.paid_amount) || 0 : 0, metodo: String(d.capture_method ?? '') }
}
