import type { Metadata } from "next"
import { StatusPedido } from "./StatusPedido"

export const metadata: Metadata = { title: "Pedido | B&B 3D", robots: { index: false, follow: false } }

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }
const um = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ""

export default async function PedidoPage({ searchParams }: Props) {
    const q = await searchParams
    return (
        <main className="container mx-auto px-4 max-w-2xl py-16 md:py-24">
            <StatusPedido orderNsu={um(q.order_nsu)} transacao={um(q.transaction_nsu)} slug={um(q.slug)} />
        </main>
    )
}
