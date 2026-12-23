import Link from "next/link"
import { CarrinhoProvider } from "./CarrinhoProvider"
import { CabecalhoLoja } from "./CabecalhoLoja"

export default function LojaLayout({ children }: { children: React.ReactNode }) {
    return (
        <CarrinhoProvider>
            <div className="min-h-screen bg-white flex flex-col">
                <CabecalhoLoja />
                <div className="flex-1">{children}</div>
                <footer className="bg-industrial-950 text-industrial-300 text-sm">
                    <div className="container mx-auto px-4 max-w-6xl py-10 grid gap-6 md:grid-cols-3">
                        <div>
                            <p className="font-black uppercase tracking-tight text-white">B&amp;B 3D</p>
                            <p className="mt-2">Impressão 3D feita na fábrica da B&amp;B, em Goiânia. Enviamos para todo o Brasil.</p>
                        </div>
                        <div className="space-y-1">
                            <p className="font-bold text-white">Atendimento</p>
                            <p>WhatsApp (62) 98243-5286</p>
                            <p>Instagram @bb3d.studio</p>
                        </div>
                        <div className="space-y-1">
                            <p className="font-bold text-white">Loja</p>
                            <p><Link className="underline hover:text-white" href="/3d/politicas">Prazo, trocas e privacidade</Link></p>
                            <p><Link className="underline hover:text-white" href="/lp/impressao-3d">Impressão 3D sob encomenda</Link></p>
                        </div>
                    </div>
                </footer>
            </div>
        </CarrinhoProvider>
    )
}
