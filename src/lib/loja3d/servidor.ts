// Liga as peças da loja ao ambiente real (banco, InfinitePay, e-mail). Só no servidor.
import { Pool } from 'pg'
import { avisarPedidoPago } from './avisos'
import { conferirPagamento } from './infinitepay'
import type { DepsConfirmacao } from './pedido'
import { buscarPedido, marcarPago, type Db } from './pedidos-db'

const g = globalThis as unknown as { __loja3dPool?: Pool }
export function db(): Db {
  g.__loja3dPool ??= new Pool({ connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL, max: 3 })
  return g.__loja3dPool
}

export const handle = () => (process.env.INFINITEPAY_HANDLE || '').replace(/^\$/, '').trim()
export const baseUrl = () => (process.env.NEXT_PUBLIC_SERVER_URL || 'https://bebiluminacao.com.br').replace(/\/$/, '')

export function depsConfirmacao(): DepsConfirmacao {
  const d = db()
  return {
    buscar: n => buscarPedido(d, n),
    conferir: q => conferirPagamento(q, { handle: handle() }),
    marcarPago: (n, c) => marcarPago(d, n, c),
    avisar: avisarPedidoPago,
  }
}
