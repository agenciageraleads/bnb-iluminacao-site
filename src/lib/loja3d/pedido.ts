// Montagem do pedido (pura) e confirmação de pagamento (com dependências injetadas, para teste).
import { randomBytes } from 'node:crypto'
import { validarItem, precoItem, prazoDiasUteis, type ItemCarrinho } from './catalogo'
import { calcularFrete, limparCep, ufDoCep, type Entrega } from './frete'

export type Endereco = { cep: string; rua: string; numero: string; bairro: string; cidade: string; uf: string; complemento?: string }
export type Comprador = { nome: string; email: string; whatsapp: string; endereco?: Endereco }

export type Pedido = {
  orderNsu: string
  status: 'aguardando' | 'pago'
  itens: ItemCarrinho[]
  entrega: Entrega
  comprador: Comprador
  freteCentavos: number
  totalCentavos: number
  prazoDiasUteis: number
  regiao: string
  pagoCentavos?: number
  metodo?: string
  transacao?: string
}

const texto = (v: unknown, max = 120) => String(v ?? '').trim().slice(0, max)

export function novoOrderNsu(): string {
  return 'B3D-' + randomBytes(6).toString('base64url').replace(/[-_]/g, 'x').slice(0, 8).toUpperCase()
}

export function montarPedido(itensBrutos: unknown, entrega: Entrega, compradorBruto: Partial<Comprador>, orderNsu = novoOrderNsu()):
  { ok: true; pedido: Pedido } | { ok: false; erro: string } {
  if (!Array.isArray(itensBrutos) || itensBrutos.length === 0) return { ok: false, erro: 'O carrinho está vazio.' }
  if (itensBrutos.length > 10) return { ok: false, erro: 'Máximo de 10 itens por pedido.' }
  const itens: ItemCarrinho[] = []
  for (const bruto of itensBrutos) {
    const v = validarItem(bruto as ItemCarrinho)
    if (!v.ok) return v
    itens.push(v.item) // só os campos conhecidos: preço vindo do navegador é descartado
  }

  const frete = calcularFrete(entrega)
  if (!frete.ok) return frete

  const nome = texto(compradorBruto?.nome)
  const email = texto(compradorBruto?.email).toLowerCase()
  const whatsapp = texto(compradorBruto?.whatsapp, 20).replace(/\D/g, '')
  if (nome.split(' ').length < 2) return { ok: false, erro: 'Escreva nome e sobrenome.' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, erro: 'E-mail inválido.' }
  if (whatsapp.length < 10 || whatsapp.length > 13) return { ok: false, erro: 'WhatsApp com DDD, só números.' }

  let endereco: Endereco | undefined
  if (entrega.tipo === 'envio') {
    const e = compradorBruto?.endereco
    endereco = {
      cep: limparCep(entrega.cep), rua: texto(e?.rua), numero: texto(e?.numero, 20), bairro: texto(e?.bairro, 80),
      cidade: texto(e?.cidade, 80), uf: ufDoCep(entrega.cep)!, complemento: texto(e?.complemento, 80) || undefined,
    }
    if (!endereco.rua || !endereco.numero || !endereco.bairro || !endereco.cidade) return { ok: false, erro: 'Preencha o endereço de entrega.' }
  }

  const subtotal = itens.reduce((s, i) => s + precoItem(i), 0)
  return {
    ok: true,
    pedido: {
      orderNsu, status: 'aguardando', itens, entrega: entrega.tipo === 'envio' ? { tipo: 'envio', cep: limparCep(entrega.cep) } : { tipo: 'retirada' },
      comprador: { nome, email, whatsapp, endereco }, freteCentavos: frete.centavos, totalCentavos: subtotal + frete.centavos,
      prazoDiasUteis: prazoDiasUteis(itens) + frete.prazoExtraDiasUteis, regiao: frete.regiao,
    },
  }
}

export type Conferencia = { pago: boolean; pagoCentavos: number; metodo: string }
export type DepsConfirmacao = {
  buscar: (orderNsu: string) => Promise<Pedido | null>
  conferir: (q: { orderNsu: string; transacao: string; slug: string }) => Promise<Conferencia>
  marcarPago: (orderNsu: string, c: { transacao: string; pagoCentavos: number; metodo: string }) => Promise<'marcado' | 'ja-pago' | 'nao-encontrado'>
  avisar: (p: Pedido) => Promise<void>
}

export type ResultadoConfirmacao = 'pago' | 'ja-pago' | 'nao-pago' | 'nao-encontrado' | 'invalido'

// Usada pelo webhook e pela página de retorno: só a consulta à InfinitePay decide se está pago.
export async function confirmarPagamento(q: { orderNsu?: unknown; transacao?: unknown; slug?: unknown }, deps: DepsConfirmacao): Promise<ResultadoConfirmacao> {
  const orderNsu = texto(q.orderNsu, 40), transacao = texto(q.transacao, 80), slug = texto(q.slug, 80)
  if (!orderNsu || !transacao || !slug) return 'invalido'
  const pedido = await deps.buscar(orderNsu)
  if (!pedido) return 'nao-encontrado'
  if (pedido.status === 'pago') return 'ja-pago'
  const c = await deps.conferir({ orderNsu, transacao, slug })
  if (!c.pago || c.pagoCentavos < pedido.totalCentavos) return 'nao-pago'
  const r = await deps.marcarPago(orderNsu, { transacao, pagoCentavos: c.pagoCentavos, metodo: c.metodo })
  if (r !== 'marcado') return r
  await deps.avisar({ ...pedido, status: 'pago', transacao, pagoCentavos: c.pagoCentavos, metodo: c.metodo })
  return 'pago'
}
