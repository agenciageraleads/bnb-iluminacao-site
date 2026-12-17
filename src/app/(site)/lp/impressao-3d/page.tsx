import type { Metadata } from "next"
import Image from "next/image"
import { Phone, Camera, FileText, Ruler, MapPin, Box, Ban } from "lucide-react"
import { WhatsApp3DButton } from "./WhatsApp3DButton"

const WHATSAPP_3D = "" // TODO Lucas: número do WhatsApp do B&B 3D (só dígitos, com 55)

const WA_MSG = "Olá! Quero orçamento de impressão 3D. Vou mandar a foto/arquivo da peça."

export const metadata: Metadata = {
    title: "Impressão 3D sob Encomenda em Goiânia | B&B 3D",
    description:
        "Impressão 3D sob encomenda em Goiânia a partir de foto, desenho ou arquivo STL/3MF. Peças técnicas, reposição, protótipos e itens personalizados em PLA e PETG. Orçamento pelo WhatsApp.",
    alternates: { canonical: "/lp/impressao-3d" },
    robots: { index: false, follow: true },
}

function CtaLink({ className, source, label, children }: { className: string; source: string; label: string; children: React.ReactNode }) {
    return (
        <WhatsApp3DButton phone={WHATSAPP_3D} message={WA_MSG} source={source} label={label} className={className}>
            {children}
        </WhatsApp3DButton>
    )
}

function AvisoSoEncomenda({ className = "" }: { className?: string }) {
    return (
        <div role="note" className={`bg-industrial-950 text-white rounded-xl p-5 text-left ${className}`}>
            <p className="flex items-center gap-2 text-accent-premium text-[11px] font-black uppercase tracking-widest mb-3">
                <Ban className="size-4" aria-hidden="true" /> Só impressão 3D personalizada sob encomenda
            </p>
            <ul className="text-sm font-bold space-y-1">
                <li>NÃO vendemos impressora 3D.</li>
                <li>NÃO vendemos filamento, resina, peças de impressora nem consumíveis.</li>
            </ul>
        </div>
    )
}

export default function Impressao3DLP() {
    return (
        <main className="min-h-screen bg-white">
            <header className="bg-white border-b border-industrial-200 shadow-sm py-3 sticky top-0 z-50">
                <div className="container mx-auto px-4 flex justify-between items-center h-14">
                    <div className="relative h-10 w-40">
                        <Image src="/logo.svg" alt="B&B Iluminação" fill className="object-contain object-left" priority />
                    </div>
                    <CtaLink
                        source="lp_impressao_3d_header"
                        label="Header"
                        className="flex items-center gap-2 bg-industrial-950 text-white hover:bg-industrial-800 active:bg-industrial-700 font-black uppercase tracking-widest text-[10px] px-4 h-10 rounded-lg transition-colors"
                    >
                        <Phone className="size-4" aria-hidden="true" />
                        <span className="hidden sm:inline">ORÇAMENTO RÁPIDO</span>
                        <span className="sm:hidden">WHATSAPP</span>
                    </CtaLink>
                </div>
            </header>

            {/* Hero */}
            <section className="pt-10 pb-16 md:py-20 bg-white relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent-premium" aria-hidden="true" />
                <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-industrial-50 border border-industrial-200 text-industrial-600 text-[11px] font-bold tracking-widest uppercase rounded-md mb-8">
                        B&amp;B 3D · Feito na fábrica da B&amp;B
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-industrial-950 leading-[0.95] mb-6 uppercase tracking-tighter">
                        Impressão 3D <br />
                        <span className="text-accent-premium">sob encomenda</span> em Goiânia
                    </h1>
                    <p className="text-industrial-500 text-lg font-medium leading-relaxed mb-6 max-w-2xl mx-auto">
                        Imprimimos a sua peça a partir de foto, desenho ou arquivo (STL/3MF). Peça técnica, reposição, protótipo ou item personalizado: chaveiro, boneco, miniatura, troféu, maquete.
                    </p>
                    <AvisoSoEncomenda className="max-w-xl mx-auto mb-8" />
                    <div>
                        <CtaLink
                            source="lp_impressao_3d_hero"
                            label="Hero"
                            className="inline-flex items-center justify-center gap-3 bg-accent-premium text-black hover:bg-yellow-300 font-black h-16 w-full sm:w-auto px-12 uppercase tracking-widest rounded-lg transition-transform hover:scale-105 shadow-2xl"
                        >
                            <Phone className="size-5" aria-hidden="true" />
                            Pedir orçamento no WhatsApp
                        </CtaLink>
                    </div>
                </div>
            </section>

            {/* Como funciona */}
            <section className="py-20 bg-industrial-50" aria-labelledby="como-funciona-3d">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="text-center mb-14">
                        <h2 id="como-funciona-3d" className="text-3xl md:text-4xl font-black text-industrial-950 uppercase tracking-tight mb-4">
                            Como funciona
                        </h2>
                        <div className="w-24 h-1 bg-accent-premium mx-auto" />
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { icon: <Camera />, n: "1", title: "Mande foto ou arquivo", desc: "Pelo WhatsApp: foto da peça, desenho com medidas ou arquivo STL/3MF." },
                            { icon: <FileText />, n: "2", title: "Receba o orçamento", desc: "Você recebe o valor e o prazo antes de qualquer produção." },
                            { icon: <MapPin />, n: "3", title: "Retire ou receba", desc: "Retire na fábrica em Goiânia ou receba a peça pronta." },
                        ].map((item) => (
                            <div key={item.n} className="bg-white border border-industrial-200 rounded-2xl p-8 hover:border-accent-premium transition-colors">
                                <div className="size-12 bg-industrial-950 text-white rounded-lg flex items-center justify-center mb-6">{item.icon}</div>
                                <p className="text-[10px] font-bold text-industrial-400 uppercase tracking-widest mb-1">Passo {item.n}</p>
                                <h3 className="font-black text-industrial-950 uppercase mb-3 text-sm">{item.title}</h3>
                                <p className="text-industrial-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Limites */}
            <section className="py-20 bg-industrial-50" aria-labelledby="limites-3d">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="text-center mb-14">
                        <h2 id="limites-3d" className="text-3xl md:text-4xl font-black text-industrial-950 uppercase tracking-tight mb-4">
                            Limites da nossa impressora
                        </h2>
                        <div className="w-24 h-1 bg-accent-premium mx-auto" />
                    </div>
                    <div className="grid sm:grid-cols-3 gap-6">
                        {[
                            { title: "Tamanho máximo", desc: "256 x 256 x 256 mm por peça. Peça maior só é feita dividida em partes e montada, se o desenho permitir." },
                            { title: "Materiais", desc: "PLA e PETG. Não fazemos resina nem metal." },
                            { title: "Bico de 0,4 mm", desc: "Detalhe muito fino tem limite: texto miúdo, paredes finas e arestas muito delicadas podem não sair." },
                        ].map((item) => (
                            <div key={item.title} className="bg-white border border-industrial-200 rounded-2xl p-8">
                                <h3 className="font-black text-industrial-950 uppercase mb-3 text-sm">{item.title}</h3>
                                <p className="text-industrial-600 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Diferenciais */}
            <section className="py-20 bg-white" aria-labelledby="diferenciais-3d">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="text-center mb-14">
                        <h2 id="diferenciais-3d" className="text-3xl md:text-4xl font-black text-industrial-950 uppercase tracking-tight mb-4">
                            Feito dentro de uma fábrica
                        </h2>
                        <div className="w-24 h-1 bg-accent-premium mx-auto" />
                        <p className="text-industrial-500 font-medium mt-6 max-w-2xl mx-auto">
                            A B&amp;B é uma indústria metalúrgica com engenharia própria. A impressão 3D segue o mesmo rigor: medida conferida antes de entregar.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-6">
                        {[
                            { icon: <Ruler />, title: "Conferência de medida", desc: "A peça é medida e comparada com a sua referência antes da entrega." },
                            { icon: <Box />, title: "PLA e PETG", desc: "PLA para peças gerais e protótipos; PETG quando a peça pede mais resistência." },
                            { icon: <Box />, title: "Até 256 × 256 × 256 mm", desc: "Impressora Bambu Lab A1. Peça maior que isso é dividida em partes." },
                        ].map((item) => (
                            <div key={item.title} className="bg-industrial-50 border border-industrial-200 rounded-2xl p-8 hover:border-accent-premium transition-colors">
                                <div className="size-12 bg-industrial-950 text-white rounded-lg flex items-center justify-center mb-6">{item.icon}</div>
                                <h3 className="font-black text-industrial-950 uppercase mb-3 text-sm">{item.title}</h3>
                                <p className="text-industrial-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Retirada */}
            <section className="py-12 bg-industrial-50" aria-labelledby="retirada-3d">
                <div className="container mx-auto px-4 max-w-3xl text-center">
                    <h2 id="retirada-3d" className="text-sm font-black text-industrial-950 uppercase tracking-widest mb-3">Retirada na fábrica</h2>
                    <address className="not-italic text-industrial-600 font-medium">
                        Rua CV-10, 204, Qd 26 Lt 02, Residencial Center Ville<br />
                        Goiânia-GO · CEP 74369-035
                    </address>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-20 md:py-28 bg-industrial-950 relative overflow-hidden" aria-labelledby="cta-3d">
                <div className="container mx-auto px-4 text-center space-y-8 relative z-10">
                    <h2 id="cta-3d" className="text-4xl md:text-6xl font-black text-white uppercase leading-none tracking-tighter">
                        TEM UMA PEÇA<br />
                        <span className="text-accent-premium">PARA IMPRIMIR?</span>
                    </h2>
                    <p className="text-industrial-400 font-medium text-lg max-w-xl mx-auto">
                        Mande a foto ou o arquivo da peça e receba o orçamento com prazo.
                    </p>
                    <AvisoSoEncomenda className="max-w-xl mx-auto border border-industrial-700" />
                    <CtaLink
                        source="lp_impressao_3d_footer"
                        label="CTA final"
                        className="inline-flex items-center justify-center gap-3 bg-accent-premium text-black hover:bg-yellow-300 font-black h-16 w-full sm:w-auto px-12 uppercase tracking-widest rounded-lg transition-transform hover:scale-105 shadow-2xl"
                    >
                        <Phone className="size-5" aria-hidden="true" />
                        FALAR PELO WHATSAPP
                    </CtaLink>
                </div>
            </section>
        </main>
    )
}
