"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useCarrinho } from "./CarrinhoProvider"

export function CabecalhoLoja() {
    const { quantidade, pronto } = useCarrinho()
    return (
        <header className="bg-white border-b border-industrial-200 shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 flex justify-between items-center h-16 max-w-6xl">
                <Link href="/3d/kimono" className="flex items-center gap-3">
                    <Image src="/3d/bb3d-logo.jpg" alt="B&B 3D" width={40} height={40} className="rounded-full ring-1 ring-industrial-200" priority />
                    <span className="font-black uppercase tracking-tight text-industrial-950 leading-none">
                        B&amp;B 3D <span className="block text-[10px] tracking-widest text-industrial-500 font-bold">Feito na fábrica da B&amp;B</span>
                    </span>
                </Link>
                <Link
                    href="/3d/carrinho"
                    aria-label={`Carrinho, ${quantidade} ${quantidade === 1 ? "item" : "itens"}`}
                    className="relative flex items-center gap-2 bg-industrial-950 text-white hover:bg-industrial-800 font-black uppercase tracking-widest text-[11px] px-4 h-11 rounded-lg transition-colors"
                >
                    <ShoppingBag className="size-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Carrinho</span>
                    {pronto && quantidade > 0 && (
                        <span className="absolute -top-2 -right-2 bg-accent-premium text-black text-[11px] font-black rounded-full size-6 grid place-items-center">
                            {quantidade}
                        </span>
                    )}
                </Link>
            </div>
        </header>
    )
}
