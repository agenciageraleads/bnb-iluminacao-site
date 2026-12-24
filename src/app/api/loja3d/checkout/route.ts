import { NextResponse } from 'next/server'
import { criarLink } from '@/lib/loja3d/infinitepay'
import { montarPedido, type Comprador } from '@/lib/loja3d/pedido'
import { salvarPedido } from '@/lib/loja3d/pedidos-db'
import { baseUrl, db, handle } from '@/lib/loja3d/servidor'
import type { Entrega } from '@/lib/loja3d/frete'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  if (!handle()) return NextResponse.json({ erro: 'Loja em configuração. Volte em breve.' }, { status: 503 })
  const corpo = (await req.json().catch(() => null)) as { itens?: unknown; entrega?: Entrega; comprador?: Partial<Comprador> } | null
  if (!corpo) return NextResponse.json({ erro: 'Pedido inválido.' }, { status: 400 })

  const m = montarPedido(corpo.itens, corpo.entrega as Entrega, corpo.comprador ?? {})
  if (!m.ok) return NextResponse.json({ erro: m.erro }, { status: 400 })

  try {
    await salvarPedido(db(), m.pedido)
    const url = await criarLink(m.pedido, { handle: handle(), baseUrl: baseUrl() })
    return NextResponse.json({ url, pedido: m.pedido.orderNsu })
  } catch (err) {
    console.error('loja3d checkout', m.pedido.orderNsu, err)
    return NextResponse.json({ erro: 'Não conseguimos abrir o pagamento agora. Tente de novo em instantes.' }, { status: 502 })
  }
}
