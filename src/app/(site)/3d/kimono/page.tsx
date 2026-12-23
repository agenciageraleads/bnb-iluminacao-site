import type { Metadata } from "next"
import Image from "next/image"
import { ArrowDown, Package, Ruler, ShieldCheck, Truck } from "lucide-react"
import { PRODUTOS, reais } from "@/lib/loja3d/catalogo"
import { ConfiguradorKimono, Complementos } from "./ConfiguradorKimono"

export const metadata: Metadata = {
    title: "Kimono em miniatura com nome | B&B 3D",
    description:
        "Kimono de karatê ou jiu-jitsu em miniatura, com a faixa da graduação e o nome na base. Presente para quem trocou de faixa ou foi campeão. Impresso em 3D em Goiânia, enviado para todo o Brasil.",
    alternates: { canonical: "/3d/kimono" },
    // Fica fora do Google até o Lucas aprovar preço, fotos e textos.
    robots: { index: false, follow: false },
}

// Para quem é o presente. As histórias completas ficam só nos vídeos dos anúncios (Lucas, 23/12/2026).
const PARA_QUEM = [
    { quem: "Mãe e pai", ocasiao: "Para o filho que começou no tatame ou trocou de faixa." },
    { quem: "Namorada e namorado", ocasiao: "Para quem treina toda noite e acabou de ser graduado." },
    { quem: "Professor", ocasiao: "Para o aluno que subiu no pódio ou chegou à faixa preta." },
]


const FAQ = [
    // Medida do arquivo de impressão montado: 176 x 130 mm. Conferir com a peça real.
    { q: "Qual o tamanho?", a: "Cerca de 17,5 cm de altura com a base e 13 cm de largura de manga a manga. Cabe na estante, na mesa do escritório ou no balcão da academia." },
    { q: "De que é feito?", a: "Plástico PLA, impresso em 3D camada por camada na fábrica da B&B, em Goiânia. A peça é leve e rígida; é decoração, não brinquedo para criança pequena." },
    { q: "Qual o prazo?", a: "Até 3 dias úteis para produzir quando as cores estão em estoque, ou até 7 quando a cor da faixa é comprada para o seu pedido. O prazo do frete soma depois. Tudo aparece no carrinho antes de pagar." },
    { q: "Como recebo?", a: "Enviamos para todo o Brasil, com o código de rastreio pelo WhatsApp. Em Goiânia você também pode retirar na fábrica, sem frete." },
    { q: "E se chegar quebrado?", a: "Mande uma foto em até 7 dias depois de receber e a gente imprime de novo, sem custo." },
    { q: "Posso pedir outra arte marcial ou outro nome de faixa?", a: "Nesta página ficam karatê e jiu-jitsu. Para outra ideia, peça um orçamento sob encomenda na nossa página de impressão 3D." },
]

export default function KimonoPage() {
    return (
        <main>
            {/* Abertura */}
            <section className="relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent-premium" aria-hidden="true" />
                <div className="container mx-auto px-4 max-w-6xl py-12 md:py-20 grid lg:grid-cols-2 gap-10 items-center">
                    <div className="text-center lg:text-left">
                        <p className="inline-block px-4 py-2 bg-industrial-50 border border-industrial-200 text-industrial-600 text-[11px] font-bold tracking-widest uppercase rounded-md mb-6">
                            Karatê e jiu-jitsu · com o nome na base
                        </p>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-industrial-950 leading-[0.95] uppercase tracking-tighter mb-6">
                            Tem conquista que merece ficar <span className="bg-accent-premium px-2 box-decoration-clone">na estante</span>
                        </h1>
                        <p className="text-industrial-500 text-lg font-medium leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                            A primeira faixa, a troca de graduação, o primeiro pódio. Um kimono em miniatura, com a faixa daquele dia e o nome de quem chegou lá. E um expositor para guardar cada faixa da jornada.
                        </p>
                        <a href="#montar" className="inline-flex items-center justify-center gap-3 bg-industrial-950 text-white hover:bg-industrial-800 font-black h-14 px-10 uppercase tracking-widest rounded-lg">
                            Montar o meu <ArrowDown className="size-5" aria-hidden="true" />
                        </a>
                        <p className="text-sm text-industrial-500 mt-4">A partir de {reais(PRODUTOS["kit-kimono"].centavos)} · Pix ou cartão · envio para todo o Brasil</p>
                    </div>
                    <figure className="mx-auto w-full max-w-md">
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                            <Image src="/3d/kimono/topo.webp" alt="Busto de kimono branco em miniatura com faixa preta, sobre base preta com frisos dourados e plaquinha com o nome João" fill priority sizes="(min-width: 1024px) 448px, 100vw" className="object-cover" />
                        </div>
                        {/* Trocar pela foto da peça real impressa assim que ela existir. */}
                        <figcaption className="text-center text-xs text-industrial-500 mt-3">Imagem simulada a partir do arquivo de impressão. Planta e livros não acompanham.</figcaption>
                    </figure>
                </div>
            </section>

            {/* Para quem */}
            <section className="py-16 bg-industrial-950 text-white" aria-labelledby="para-quem">
                <div className="container mx-auto px-4 max-w-6xl">
                    <h2 id="para-quem" className="text-3xl md:text-4xl font-black uppercase tracking-tight text-center mb-4">Um presente que fica</h2>
                    <div className="w-24 h-1 bg-accent-premium mx-auto mb-12" />
                    <div className="grid md:grid-cols-3 gap-6">
                        {PARA_QUEM.map(p => (
                            <div key={p.quem} className="bg-industrial-900 rounded-2xl p-7 border border-industrial-800">
                                <p className="text-accent-premium text-[11px] font-black uppercase tracking-widest mb-3">{p.quem}</p>
                                <p className="text-industrial-100 leading-relaxed">{p.ocasiao}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Montar */}
            <section id="montar" className="scroll-mt-20 py-16 md:py-24" aria-labelledby="montar-titulo">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-14">
                        <h2 id="montar-titulo" className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">Monte o kimono</h2>
                        <div className="w-24 h-1 bg-accent-premium mx-auto" />
                        <p className="font-medium mt-6 text-industrial-500">Arte marcial, cor do kimono, faixa e o nome. A gente imprime, monta e envia.</p>
                    </div>
                    <ConfiguradorKimono />
                </div>
            </section>

            {/* Complementos */}
            <section className="py-16 bg-industrial-50" aria-labelledby="colecao">
                <div className="container mx-auto px-4 max-w-5xl">
                    <h2 id="colecao" className="text-2xl md:text-3xl font-black uppercase tracking-tight text-center mb-10">Complete a coleção</h2>
                    <Complementos />
                </div>
            </section>

            {/* Garantias */}
            <section className="py-14 border-y border-industrial-200">
                <div className="container mx-auto px-4 max-w-6xl grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
                    {[
                        { i: Ruler, t: "Nome na base", d: "Até 12 caracteres, em relevo." },
                        { i: Package, t: "Embalado para viagem", d: "Caixa com proteção para peça impressa." },
                        { i: Truck, t: "Todo o Brasil", d: "Ou retirada na fábrica em Goiânia." },
                        { i: ShieldCheck, t: "Chegou quebrado?", d: "Foto em até 7 dias e imprimimos de novo." },
                    ].map(({ i: Icone, t, d }) => (
                        <div key={t} className="flex gap-3">
                            <Icone className="size-6 text-industrial-950 shrink-0" aria-hidden="true" />
                            <div><p className="font-black">{t}</p><p className="text-industrial-500">{d}</p></div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Perguntas */}
            <section className="py-16 md:py-24" aria-labelledby="faq-kimono">
                <div className="container mx-auto px-4 max-w-3xl">
                    <h2 id="faq-kimono" className="text-3xl font-black uppercase tracking-tight text-center mb-10">Perguntas frequentes</h2>
                    <div className="space-y-3">
                        {FAQ.map(f => (
                            <details key={f.q} className="group rounded-xl border border-industrial-200 p-5 open:bg-industrial-50">
                                <summary className="font-bold cursor-pointer list-none flex justify-between gap-4">
                                    {f.q}<span className="text-industrial-400 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                                </summary>
                                <p className="text-industrial-600 mt-3 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}
