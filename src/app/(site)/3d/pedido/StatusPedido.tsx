"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { CheckCircle2, Clock } from "lucide-react"
import { reais } from "@/lib/loja3d/catalogo"
import { useCarrinho } from "../CarrinhoProvider"

type Status = { status: "pago" | "aguardando" | "desconhecido"; prazoDiasUteis?: number; totalCentavos?: number; retirada?: boolean }
type Fbq = (acao: string, evento: string, dados: Record<string, unknown>) => void

export function StatusPedido({ orderNsu, transacao, slug }: { orderNsu: string; transacao: string; slug: string }) {
    const { limpar } = useCarrinho()
    const [s, setS] = useState<Status | null>(orderNsu ? null : { status: "desconhecido" })

    useEffect(() => {
        if (!orderNsu) return
        let vivo = true
        const q = new URLSearchParams({ order_nsu: orderNsu, transaction_nsu: transacao, slug })
        const consultar = async (tentativa: number) => {
            const r = await fetch(`/api/loja3d/status?${q}`).catch(() => null)
            const j: Status = r ? await r.json().catch(() => ({ status: "aguardando" })) : { status: "aguardando" }
            if (!vivo) return
            setS(j)
            if (j.status === "aguardando" && tentativa < 5) setTimeout(() => consultar(tentativa + 1), 4000)
        }
        consultar(0)
        return () => { vivo = false }
    }, [orderNsu, transacao, slug])

    useEffect(() => {
        if (s?.status !== "pago") return
        limpar()
        const chave = `bb3d-compra-${orderNsu}`
        if (sessionStorage.getItem(chave)) return
        sessionStorage.setItem(chave, "1")
        const fbq = (window as unknown as { fbq?: Fbq }).fbq
        fbq?.("track", "Purchase", { value: (s.totalCentavos ?? 0) / 100, currency: "BRL", content_name: "kimono" })
    }, [s, orderNsu, limpar])

    if (!s) return <p className="text-center text-industrial-500">Conferindo o pagamento…</p>

    if (s.status === "pago")
        return (
            <div className="text-center space-y-5">
                <CheckCircle2 className="size-16 text-green-600 mx-auto" aria-hidden="true" />
                <h1 className="text-3xl font-black uppercase tracking-tight">Pedido confirmado</h1>
                <p className="text-industrial-600">
                    Recebemos {reais(s.totalCentavos ?? 0)}. Seu pedido {orderNsu} entrou na fila de impressão e fica{" "}
                    {s.retirada ? "pronto para retirar" : "pronto e despachado"} em até <strong>{s.prazoDiasUteis} dias úteis</strong>.
                </p>
                <p className="text-industrial-600">Mandamos a confirmação por e-mail e, {s.retirada ? "quando estiver pronto, avisamos" : "quando sair, o rastreio"} pelo WhatsApp.</p>
                <Link href="/3d/kimono" className="inline-flex bg-industrial-950 text-white font-black uppercase tracking-widest text-xs px-8 h-12 items-center rounded-lg">Voltar à loja</Link>
            </div>
        )

    return (
        <div className="text-center space-y-5">
            <Clock className="size-16 text-industrial-400 mx-auto" aria-hidden="true" />
            <h1 className="text-3xl font-black uppercase tracking-tight">{s.status === "aguardando" ? "Pagamento em análise" : "Pedido não encontrado"}</h1>
            <p className="text-industrial-600">
                {s.status === "aguardando"
                    ? "Ainda não recebemos a confirmação do pagamento. Assim que ela chegar, você recebe um e-mail. Pagamento por Pix costuma confirmar em segundos."
                    : "Não achamos este pedido. Se você pagou, fale com a gente pelo WhatsApp (62) 98243-5286 com o comprovante."}
            </p>
            <Link href="/3d/carrinho" className="inline-block underline font-bold">Voltar ao carrinho</Link>
        </div>
    )
}
