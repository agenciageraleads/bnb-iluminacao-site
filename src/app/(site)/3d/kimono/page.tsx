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

// Histórias na fórmula da Pixar (Era uma vez / Todo dia / Até que um dia / Por causa disso / E por causa disso / Até que, finalmente).
const HISTORIAS = [
    {
        para: "Da mãe para o filho",
        texto: [
            "Era uma vez um menino de 7 anos que amarrava a faixa branca sozinho no vestiário.",
            "Todo treino, ele caía e levantava.",
            "Até que um dia o professor chamou o nome dele na frente da turma: faixa cinza.",
            "Por causa disso, ele dormiu de kimono naquela noite.",
            "E por causa disso, a mãe quis guardar aquele dia para sempre.",
            "Até que, finalmente, o kimono em miniatura, com o nome dele e a faixa nova, foi parar na estante do quarto.",
        ],
    },
    {
        para: "Dela para ele",
        texto: [
            "Era uma vez um rapaz que treinava jiu-jitsu toda noite, depois do trabalho.",
            "Todo treino, ela ouvia no caminho de casa a finalização que quase tinha saído.",
            "Até que um dia ele chegou calado, com a faixa azul na mão.",
            "Por causa disso, ela ouviu a mesma história três vezes naquela noite.",
            "E por causa disso, quis que aquele dia tivesse um lugar na casa dos dois.",
            "Até que, finalmente, o kimono em miniatura, com a faixa azul e o nome dele, ficou na estante da sala.",
        ],
    },
    {
        para: "Do professor para a aluna",
        texto: [
            "Era uma vez uma aluna que chegou na academia sem saber cair.",
            "Todo sábado, o professor ficava depois da aula corrigindo o mesmo rolamento.",
            "Até que um dia ela subiu no pódio do estadual.",
            "Por causa disso, a academia inteira gritou o nome dela.",
            "E por causa disso, o professor quis dar algo que ela guardasse mais do que a medalha.",
            "Até que, finalmente, ela recebeu o kimono em miniatura com o próprio nome, das mãos de quem ensinou ela a cair.",
        ],
    },
]

const FAQ = [
    { q: "Qual o tamanho?", a: "Cerca de 14 cm de altura com a base. Cabe na estante, na mesa do escritório ou no balcão da academia." },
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
                            A primeira faixa, a troca de graduação, o primeiro pódio. Um kimono em miniatura, com a faixa daquele dia e o nome de quem chegou lá.
                        </p>
                        <a href="#montar" className="inline-flex items-center justify-center gap-3 bg-industrial-950 text-white hover:bg-industrial-800 font-black h-14 px-10 uppercase tracking-widest rounded-lg">
                            Montar o meu <ArrowDown className="size-5" aria-hidden="true" />
                        </a>
                        <p className="text-sm text-industrial-500 mt-4">A partir de {reais(PRODUTOS["kit-kimono"].centavos)} · Pix ou cartão · envio para todo o Brasil</p>
                    </div>
                    <div className="relative mx-auto w-full max-w-sm">
                        <div className="relative aspect-[61/99] rounded-2xl overflow-hidden bg-industrial-100 ring-1 ring-industrial-200 shadow-2xl">
                            <Image src="/3d/kimono/kimono-render-provisorio.jpg" alt="Kimono branco em miniatura com faixa preta e base com nome" fill priority sizes="(min-width: 1024px) 384px, 90vw" className="object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Histórias */}
            <section className="py-16 md:py-24 bg-industrial-950 text-white" aria-labelledby="historias">
                <div className="container mx-auto px-4 max-w-6xl">
                    <h2 id="historias" className="text-3xl md:text-4xl font-black uppercase tracking-tight text-center mb-4">Cada faixa tem uma história</h2>
                    <div className="w-24 h-1 bg-accent-premium mx-auto mb-14" />
                    <div className="grid md:grid-cols-3 gap-6">
                        {HISTORIAS.map(h => (
                            <article key={h.para} className="bg-industrial-900 rounded-2xl p-7 border border-industrial-800">
                                <p className="text-accent-premium text-[11px] font-black uppercase tracking-widest mb-5">{h.para}</p>
                                <div className="space-y-3 text-industrial-200 leading-relaxed">
                                    {h.texto.map((frase, i) => (
                                        <p key={i} className={i === h.texto.length - 1 ? "text-white font-bold" : ""}>{frase}</p>
                                    ))}
                                </div>
                            </article>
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
                        { i: Ruler, t: "Cerca de 14 cm", d: "Com a base e o nome em relevo." },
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
