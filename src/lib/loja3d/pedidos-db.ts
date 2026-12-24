// Tabela própria dos pedidos da loja B&B 3D. Não é coleção do Payload: criada aqui, só acrescenta.
import type { Pedido } from './pedido'

export type Db = { query: (sql: string, params?: unknown[]) => Promise<{ rows: Record<string, unknown>[] }> }

const CRIAR = `
CREATE TABLE IF NOT EXISTS loja3d_pedidos (
  order_nsu        text PRIMARY KEY,
  criado_em        timestamptz NOT NULL DEFAULT now(),
  status           text NOT NULL CHECK (status IN ('aguardando', 'pago')),
  itens            jsonb NOT NULL,
  entrega          jsonb NOT NULL,
  comprador        jsonb NOT NULL,
  regiao           text NOT NULL,
  frete_centavos   integer NOT NULL,
  total_centavos   integer NOT NULL,
  prazo_dias_uteis integer NOT NULL,
  pago_em          timestamptz,
  transacao        text,
  metodo           text,
  pago_centavos    integer
)`

const prontos = new WeakSet<object>()
export async function garantirTabela(db: Db) {
  if (prontos.has(db)) return
  await db.query(CRIAR)
  prontos.add(db)
}

export async function salvarPedido(db: Db, p: Pedido) {
  await garantirTabela(db)
  await db.query(
    `INSERT INTO loja3d_pedidos (order_nsu, status, itens, entrega, comprador, regiao, frete_centavos, total_centavos, prazo_dias_uteis)
     VALUES ($1, 'aguardando', $2, $3, $4, $5, $6, $7, $8)`,
    [p.orderNsu, JSON.stringify(p.itens), JSON.stringify(p.entrega), JSON.stringify(p.comprador), p.regiao, p.freteCentavos, p.totalCentavos, p.prazoDiasUteis],
  )
}

const json = (v: unknown) => (typeof v === 'string' ? JSON.parse(v) : v)

export async function buscarPedido(db: Db, orderNsu: string): Promise<Pedido | null> {
  await garantirTabela(db)
  const { rows } = await db.query('SELECT * FROM loja3d_pedidos WHERE order_nsu = $1', [orderNsu])
  const r = rows[0]
  if (!r) return null
  return {
    orderNsu: String(r.order_nsu), status: r.status as Pedido['status'], itens: json(r.itens), entrega: json(r.entrega), comprador: json(r.comprador),
    regiao: String(r.regiao), freteCentavos: Number(r.frete_centavos), totalCentavos: Number(r.total_centavos), prazoDiasUteis: Number(r.prazo_dias_uteis),
    pagoCentavos: r.pago_centavos == null ? undefined : Number(r.pago_centavos), metodo: (r.metodo as string) ?? undefined, transacao: (r.transacao as string) ?? undefined,
  }
}

// Atômico: só um aviso consegue passar de 'aguardando' para 'pago'.
export async function marcarPago(db: Db, orderNsu: string, c: { transacao: string; pagoCentavos: number; metodo: string }) {
  await garantirTabela(db)
  const { rows } = await db.query(
    `UPDATE loja3d_pedidos SET status = 'pago', pago_em = now(), transacao = $2, pago_centavos = $3, metodo = $4
     WHERE order_nsu = $1 AND status = 'aguardando' RETURNING order_nsu`,
    [orderNsu, c.transacao, c.pagoCentavos, c.metodo],
  )
  if (rows.length) return 'marcado' as const
  const existe = await db.query('SELECT 1 FROM loja3d_pedidos WHERE order_nsu = $1', [orderNsu])
  return existe.rows.length ? ('ja-pago' as const) : ('nao-encontrado' as const)
}
