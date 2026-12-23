"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { validarItem, precoItem, type ItemCarrinho } from "@/lib/loja3d/catalogo"

const CHAVE = "bb3d-carrinho-v1"

type Carrinho = {
    itens: ItemCarrinho[]
    pronto: boolean
    quantidade: number
    subtotal: number
    adicionar: (i: ItemCarrinho) => void
    alterar: (indice: number, quantidade: number) => void
    remover: (indice: number) => void
    limpar: () => void
}

const Ctx = createContext<Carrinho | null>(null)

const mesmo = (a: ItemCarrinho, b: ItemCarrinho) =>
    a.produto === b.produto && a.arte === b.arte && a.faixa === b.faixa && a.corKimono === b.corKimono && a.nome === b.nome

export function CarrinhoProvider({ children }: { children: React.ReactNode }) {
    const [itens, setItens] = useState<ItemCarrinho[]>([])
    const [pronto, setPronto] = useState(false)

    useEffect(() => {
        try {
            const salvo = JSON.parse(localStorage.getItem(CHAVE) || "[]")
            // Carrinho antigo ou mexido à mão: só ficam os itens que ainda valem.
            const validos = Array.isArray(salvo) ? salvo.map(validarItem).flatMap(v => (v.ok ? [v.item] : [])) : []
            // eslint-disable-next-line react-hooks/set-state-in-effect -- carrinho só existe no navegador; lido depois da hidratação
            setItens(validos)
        } catch {
            setItens([])
        }
        setPronto(true)
    }, [])

    useEffect(() => {
        if (pronto) localStorage.setItem(CHAVE, JSON.stringify(itens))
    }, [itens, pronto])

    const adicionar = useCallback((novo: ItemCarrinho) => {
        setItens(atual => {
            const i = atual.findIndex(x => mesmo(x, novo))
            if (i < 0) return [...atual, novo]
            return atual.map((x, j) => (j === i ? { ...x, quantidade: Math.min(5, x.quantidade + novo.quantidade) } : x))
        })
    }, [])
    const alterar = useCallback((indice: number, quantidade: number) => {
        setItens(atual => atual.map((x, j) => (j === indice ? { ...x, quantidade: Math.max(1, Math.min(5, quantidade)) } : x)))
    }, [])
    const remover = useCallback((indice: number) => setItens(atual => atual.filter((_, j) => j !== indice)), [])
    const limpar = useCallback(() => setItens([]), [])

    const valor = useMemo<Carrinho>(() => ({
        itens, pronto, adicionar, alterar, remover, limpar,
        quantidade: itens.reduce((s, i) => s + i.quantidade, 0),
        subtotal: itens.reduce((s, i) => s + precoItem(i), 0),
    }), [itens, pronto, adicionar, alterar, remover, limpar])

    return <Ctx.Provider value={valor}>{children}</Ctx.Provider>
}

export function useCarrinho() {
    const c = useContext(Ctx)
    if (!c) throw new Error("useCarrinho fora do CarrinhoProvider")
    return c
}
