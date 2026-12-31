import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { ArrowRight, Scissors, ShieldCheck, Zap, Maximize2, Cpu, FileCheck } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { withSocial } from "@/lib/seo/metadata"

export const metadata: Metadata = withSocial("/servicos/corte-laser", {
    title: "Corte a Laser Industrial",
    description: "Corte a laser de fibra de 3 kW em chapas e tubos de aço, sem rebarba. A partir de 10 peças por pedido, ou demanda programada e recorrente.",
})

export default function CorteLaserPage() {
    return (
        <main className="min-h-screen bg-white">
            <Header />

            {/* Hero Section */}
            <section className="pt-32 pb-24 bg-industrial-950 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#facc15_0%,transparent_50%)] animate-pulse" />
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl">
                        <Link 
                            href="/servicos" 
                            className="inline-flex items-center gap-2 text-accent-premium text-xs font-black uppercase tracking-widest mb-8 hover:translate-x-[-4px] transition-transform"
                        >
                            <ArrowRight className="size-4 rotate-180" />
                            Voltar para Serviços
                        </Link>
                        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6 leading-[0.85]">
                            Corte a Laser <br />
                            <span className="text-accent-premium">Industrial</span>
                        </h1>
                        <p className="text-industrial-400 text-xl max-w-2xl leading-relaxed mb-10">
                            Laser de fibra de 3 kW para corte e furação em <strong className="text-white">tubos e chapas</strong> de aço, com mesa de 3×1,5 m e medida repetível. <strong className="text-white">Lote mínimo: 10 peças por pedido, ou demanda programada e recorrente.</strong>
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/contato" className="bg-accent-premium text-black h-16 px-10 flex items-center justify-center font-black uppercase tracking-widest text-xs rounded-lg hover:bg-white transition-all shadow-xl">
                                Solicitar Orçamento Laser
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technical Stats */}
            <section className="py-20 border-b border-industrial-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: "Tubos & Chapas", label: "Formatos Suportados" },
                            { value: "Fibra 3 kW", label: "Tipo de laser" },
                            { value: "3×1,5 m", label: "Área de Mesa" },
                            { value: "Sem rebarba", label: "Acabamento do Corte" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center md:text-left">
                                <p className="text-4xl font-black text-industrial-900 mb-2">{stat.value}</p>
                                <p className="text-[10px] font-bold text-industrial-400 uppercase tracking-[0.2em]">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Content */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <div className="aspect-square bg-industrial-100 rounded-2xl relative overflow-hidden group">
                                <Image 
                                    src="/images/servicos/corte-laser.jpg" 
                                    alt="Processo de Corte a Laser Industrial B&B" 
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                                />
                                <div className="absolute inset-0 bg-industrial-950/20 mix-blend-overlay" />
                            </div>
                            <div className="absolute -bottom-8 -right-8 size-40 bg-accent-premium rounded-2xl flex flex-col items-center justify-center text-center p-4 shadow-2xl">
                                <p className="text-4xl font-black text-industrial-950">Sem</p>
                                <p className="text-[10px] font-black uppercase tracking-tight text-industrial-950 leading-none">rebarba nem quina viva</p>
                            </div>
                        </div>

                        <div className="space-y-12">
                            <div>
                                <h2 className="text-4xl font-black uppercase text-industrial-950 mb-6">Por que escolher o <span className="text-industrial-400">Laser B&B?</span></h2>
                                <p className="text-industrial-600 text-lg leading-relaxed">
                                    O laser de fibra faz corte e furação com medida repetível, sem rebarba nem quina viva. As peças seguem para dobra ou solda.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {[
                                    { icon: <Cpu />, title: "Arquivo Técnico", desc: "Cotação a partir do seu arquivo: DXF, DWG, PDF ou imagem da peça." },
                                    { icon: <ShieldCheck />, title: "Consistência", desc: "Medida repetível entre as peças do lote." },
                                    { icon: <Maximize2 />, title: "Formatos", desc: "Corte e furação em chapas e tubos de aço, com mesa de 3×1,5 m." },
                                    { icon: <FileCheck />, title: "Pronto para Uso", desc: "Peças saem prontas para a etapa de dobra ou soldagem." }
                                ].map((item, i) => (
                                    <div key={i} className="space-y-3">
                                        <div className="text-accent-premium">{item.icon}</div>
                                        <h3 className="text-lg font-black uppercase text-industrial-900">{item.title}</h3>
                                        <p className="text-sm text-industrial-500 leading-relaxed">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Applications */}
            <section className="py-24 bg-industrial-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-black uppercase text-industrial-900 text-center mb-16">Aplicações Reais</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Chapas Metálicas", tag: "Corte Plano" },
                            { title: "Tubos de Aço", tag: "Corte Tubular" },
                            { title: "Peças Sob Medida", tag: "Especial" }
                        ].map((app, i) => (
                            <div key={i} className="bg-white p-8 border border-industrial-200 rounded-2xl">
                                <div className="text-accent-premium text-[10px] font-black uppercase tracking-widest mb-4">{app.tag}</div>
                                <h3 className="text-xl font-black uppercase text-industrial-900 mb-4">{app.title}</h3>
                                <div className="h-1 w-12 bg-industrial-100" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-24 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl md:text-6xl font-black uppercase text-industrial-950 mb-8">
                        Tem um Lote <br />
                        <span className="text-accent-premium">para Cortar?</span>
                    </h2>
                    <p className="text-industrial-500 mb-12 max-w-xl mx-auto font-medium">
                        Envie o arquivo técnico e a quantidade de peças. Atendemos a partir de 10 peças por pedido, ou demanda programada e recorrente.
                    </p>
                    <Link 
                        href="/contato" 
                        className="inline-flex items-center gap-4 bg-industrial-900 text-white h-16 px-12 font-black uppercase tracking-widest text-xs rounded-lg hover:bg-accent-premium hover:text-black transition-all shadow-2xl"
                    >
                        Solicitar Cotação
                        <ArrowRight className="size-5" />
                    </Link>
                </div>
            </section>
        </main>
    )
}
