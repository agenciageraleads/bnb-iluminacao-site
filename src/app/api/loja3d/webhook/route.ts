import { NextResponse } from 'next/server'
import { confirmarPagamento } from '@/lib/loja3d/pedido'
import { depsConfirmacao } from '@/lib/loja3d/servidor'

export const dynamic = 'force-dynamic'

// Aviso da InfinitePay. Não tem assinatura: confirmarPagamento consulta o payment_check antes de liberar.
export async function POST(req: Request) {
  const c = (await req.json().catch(() => null)) as Record<string, unknown> | null
  if (!c) return NextResponse.json({ ok: false }, { status: 400 })
  try {
    const r = await confirmarPagamento({ orderNsu: c.order_nsu, transacao: c.transaction_nsu, slug: c.invoice_slug ?? c.slug }, depsConfirmacao())
    if (r === 'invalido') return NextResponse.json({ ok: false }, { status: 400 })
    return NextResponse.json({ ok: true, resultado: r })
  } catch (err) {
    console.error('loja3d webhook', c.order_nsu, err)
    return NextResponse.json({ ok: false }, { status: 500 }) // a InfinitePay tenta de novo
  }
}
