import type { Metadata } from "next"
import { TelaCarrinho } from "./TelaCarrinho"

export const metadata: Metadata = { title: "Carrinho | B&B 3D", robots: { index: false, follow: false } }

export default function CarrinhoPage() {
    return (
        <main className="container mx-auto px-4 max-w-6xl py-10 md:py-16">
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-10">Carrinho</h1>
            <TelaCarrinho />
        </main>
    )
}
