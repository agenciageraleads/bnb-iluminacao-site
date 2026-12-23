import { NextResponse } from 'next/server'
import { confirmarPagamento } from '@/lib/loja3d/pedido'
import { depsConfirmacao } from '@/lib/loja3d/servidor'

export const dynamic = 'force-dynamic'

// Página de retorno: confere o pagamento (mesma regra do webhook) e devolve só o que a tela precisa.
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams
  const orderNsu = q.get('order_nsu') ?? ''
  try {
    const deps = depsConfirmacao()
    const r = await confirmarPagamento({ orderNsu, transacao: q.get('transaction_nsu'), slug: q.get('slug') }, deps)
    if (r === 'invalido' || r === 'nao-encontrado') return NextResponse.json({ status: 'desconhecido' }, { status: 404 })
    const p = await deps.buscar(orderNsu)
    return NextResponse.json({ status: p?.status ?? 'aguardando', prazoDiasUteis: p?.prazoDiasUteis, totalCentavos: p?.totalCentavos, retirada: p?.entrega.tipo === 'retirada' })
  } catch (err) {
    console.error('loja3d status', orderNsu, err)
    return NextResponse.json({ status: 'aguardando' }, { status: 200 })
  }
}
