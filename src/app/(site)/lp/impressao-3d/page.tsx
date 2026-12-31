import type { Metadata } from "next"
import Image from "next/image"
import { Phone, Camera, FileText, Ruler, MapPin, Box, Ban, Layers, Crosshair } from "lucide-react"
import { WhatsApp3DButton } from "./WhatsApp3DButton"

// WhatsApp do B&B 3D (Lucas, 16/12/2026). Só dígitos, com 55.
const WHATSAPP_3D = "5562982435286"

const WA_MSG = "Olá! Quero orçamento de impressão 3D. Vou mandar a foto/arquivo da peça."

const IMG = "/lp/impressao-3d"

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

const CTA_AMARELO =
    "inline-flex items-center justify-center gap-3 bg-accent-premium text-black hover:bg-yellow-300 font-black h-16 w-full sm:w-auto px-12 uppercase tracking-widest rounded-lg transition-transform hover:scale-105 shadow-2xl"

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

function Titulo({ id, children, sub, escuro = false }: { id: string; children: React.ReactNode; sub?: string; escuro?: boolean }) {
    return (
        <div className="text-center mb-14">
            <h2 id={id} className={`scroll-mt-28 text-3xl md:text-4xl font-black uppercase tracking-tight mb-4 ${escuro ? "text-white" : "text-industrial-950"}`}>
                {children}
            </h2>
            <div className="w-24 h-1 bg-accent-premium mx-auto" />
            {sub && <p className={`font-medium mt-6 max-w-2xl mx-auto ${escuro ? "text-industrial-300" : "text-industrial-500"}`}>{sub}</p>}
        </div>
    )
}

// Fotos reais de encomendas, com nome e logo trocados para não identificar o cliente.
const ENCOMENDAS = [
    { src: "encomenda-boneco-pessoa.jpg", alt: "Boneco de uma chef de cozinha impresso em 3D, com chapéu, avental com logo e base com nome", title: "Boneco da pessoa", desc: "Feito a partir da foto, com roupa, profissão, logo e nome na base." },
    { src: "encomenda-kimono-nome.jpg", alt: "Miniatura de kimono branco com faixa preta impressa em 3D, sobre base com nome", title: "Kimono com nome", desc: "Miniatura para graduação ou campeonato, com a faixa e o nome na base." },
]

const GALERIA = [
    { src: "pecas-tecnicas.jpg", alt: "Engrenagens, hélice e peças técnicas impressas em 3D", title: "Peças técnicas", desc: "Engrenagens, suportes, buchas, tampas e encaixes." },
    { src: "boneco-raposa.jpg", alt: "Boneco de raposa colorido impresso em 3D", title: "Bonecos e mascotes", desc: "Personagem próprio, mascote da empresa ou presente." },
    { src: "busto-personalizado.jpg", alt: "Busto em miniatura impresso em 3D na palma da mão", title: "Bustos e miniaturas", desc: "Miniatura a partir de modelo 3D, para lembrança ou decoração." },
    { src: "personalizados-dinos.jpg", alt: "Três dinossauros articulados impressos em 3D", title: "Lotes e brindes", desc: "Várias unidades iguais para evento, festa ou brinde." },
    { src: "bancada-pecas.jpg", alt: "Mesa com várias peças e protótipos impressos em 3D", title: "Protótipos", desc: "Teste forma e encaixe antes de fabricar em outro material." },
    { src: "boneco-pinguim.jpg", alt: "Pinguim colorido impresso em 3D", title: "Decoração e presentes", desc: "Chaveiros, topos, troféus e peças com nome ou logo." },
]

const FAQ = [
    { q: "Quanto custa?", a: "Encomendas a partir de R$ 100. O valor final depende do tamanho, do tempo de máquina e do material. Mande a foto ou o arquivo pelo WhatsApp e você recebe o orçamento com o valor e o prazo antes de qualquer produção." },
    { q: "Preciso ter o arquivo 3D?", a: "Não. Uma foto da peça com as medidas principais (de preferência com uma régua ou paquímetro na foto) já serve para avaliar. Se a peça precisar ser desenhada, a gente faz a modelagem e ela entra no orçamento." },
    { q: "Vocês vendem filamento ou impressora?", a: "Não. Não vendemos impressora 3D, filamento, resina, peças de impressora nem consumíveis. Fazemos apenas impressões 3D personalizadas sob encomenda." },
    { q: "Qual o tamanho máximo?", a: "256 x 256 x 256 mm por peça. Peça maior só é feita dividida em partes e montada, quando o desenho permite." },
    { q: "Quais materiais?", a: "PLA, para peças gerais, decoração e protótipos, e PETG, quando a peça pede mais resistência. Não fazemos resina nem metal." },
    { q: "Como recebo a peça?", a: "Retirada na fábrica, em Goiânia, ou entrega em Goiânia e região, combinada no orçamento." },
]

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
                <div className="container mx-auto px-4 relative z-10 max-w-6xl grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                    <div className="text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-industrial-50 border border-industrial-200 text-industrial-600 text-[11px] font-bold tracking-widest uppercase rounded-md mb-8">
                            B&amp;B 3D · Feito na fábrica da B&amp;B
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-industrial-950 leading-[0.95] mb-6 uppercase tracking-tighter">
                            Impressão 3D <br />
                            <span className="text-accent-premium">sob encomenda</span> em Goiânia
                        </h1>
                        <p className="text-industrial-500 text-lg font-medium leading-relaxed mb-6 max-w-2xl mx-auto lg:mx-0">
                            Imprimimos a sua peça a partir de foto, desenho ou arquivo (STL/3MF). Peça técnica, reposição, protótipo ou item personalizado: chaveiro, boneco, miniatura, troféu, maquete.
                        </p>
                        <AvisoSoEncomenda className="max-w-xl mx-auto lg:mx-0 mb-8" />
                        <CtaLink source="lp_impressao_3d_hero" label="Hero" className={CTA_AMARELO}>
                            <Phone className="size-5" aria-hidden="true" />
                            Pedir orçamento no WhatsApp
                        </CtaLink>
                        <p className="text-industrial-600 text-sm font-bold mt-4">
                            Encomendas a partir de R$ 100. Você aprova o valor antes de produzir.
                        </p>
                    </div>
                    <figure className="relative">
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white ring-1 ring-industrial-200">
                            <Image
                                src={`${IMG}/impressora-imprimindo.jpg`}
                                alt="Impressora 3D imprimindo uma peça amarela, camada por camada"
                                fill
                                priority
                                sizes="(min-width: 1024px) 560px, 100vw"
                                className="object-cover"
                            />
                        </div>
                        <figcaption className="absolute -bottom-5 left-4 right-4 sm:left-auto sm:right-6 sm:w-auto bg-industrial-950 text-white rounded-xl px-5 py-3 shadow-xl flex items-center gap-3">
                            <Layers className="size-5 text-accent-premium shrink-0" aria-hidden="true" />
                            <span className="text-[11px] font-black uppercase tracking-widest">Camada por camada, a partir do seu arquivo</span>
                        </figcaption>
                    </figure>
                </div>
            </section>

            {/* Encomendas reais */}
            <section className="py-20 bg-industrial-950" aria-labelledby="encomendas-3d">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Titulo id="encomendas-3d" escuro sub="Peças que clientes pediram e saíram da nossa impressora.">
                        Encomendas que já fizemos
                    </Titulo>
                    <div className="grid sm:grid-cols-2 gap-6">
                        {ENCOMENDAS.map((e) => (
                            <figure key={e.src} className="bg-white rounded-2xl overflow-hidden">
                                <div className="relative aspect-square">
                                    <Image src={`${IMG}/${e.src}`} alt={e.alt} fill sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <figcaption className="p-6">
                                    <h3 className="font-black text-industrial-950 uppercase mb-2 text-sm">{e.title}</h3>
                                    <p className="text-industrial-600 text-sm leading-relaxed">{e.desc}</p>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                    <p className="text-center text-xs text-industrial-300 mt-6">
                        Fotos reais. Trocamos o nome e a logo para preservar os clientes.
                    </p>
                    <div className="text-center mt-10">
                        <CtaLink source="lp_impressao_3d_encomendas" label="Encomendas" className={CTA_AMARELO}>
                            <Phone className="size-5" aria-hidden="true" />
                            Quero uma peça assim
                        </CtaLink>
                        <p className="text-white text-sm font-bold mt-4">A partir de R$ 100. Mande a foto e receba o valor e o prazo.</p>
                    </div>
                </div>
            </section>

            {/* Como funciona */}
            <section className="py-20 bg-industrial-50" aria-labelledby="como-funciona-3d">
                <div className="container mx-auto px-4 max-w-5xl">
                    <Titulo id="como-funciona-3d">Como funciona</Titulo>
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

            {/* O que imprimimos */}
            <section className="py-20 bg-white" aria-labelledby="o-que-imprimimos-3d">
                <div className="container mx-auto px-4 max-w-6xl">
                    <Titulo id="o-que-imprimimos-3d" sub="Do técnico ao personalizado: se cabe na impressora e no material, a gente imprime.">
                        O que imprimimos
                    </Titulo>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {GALERIA.map((g) => (
                            <figure key={g.src} className="group bg-industrial-50 border border-industrial-200 rounded-2xl overflow-hidden hover:border-accent-premium transition-colors">
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <Image
                                        src={`${IMG}/${g.src}`}
                                        alt={g.alt}
                                        fill
                                        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <figcaption className="p-6">
                                    <h3 className="font-black text-industrial-950 uppercase mb-2 text-sm">{g.title}</h3>
                                    <p className="text-industrial-500 text-sm leading-relaxed">{g.desc}</p>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                    <p className="text-center text-[11px] text-industrial-400 mt-6">Fotos ilustrativas. As peças feitas por nós estão marcadas ou na seção de encomendas.</p>
                </div>
            </section>

            {/* Feito aqui */}
            <section className="py-20 bg-industrial-50" aria-labelledby="feito-aqui-3d">
                <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-5 gap-10 items-center">
                    <figure className="lg:col-span-3 relative">
                        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-xl ring-1 ring-industrial-200">
                            <Image
                                src={`${IMG}/aviao-impresso-bb3d.jpg`}
                                alt="Miniatura de biplano amarelo impressa em 3D na B&B 3D"
                                fill
                                sizes="(min-width: 1024px) 680px, 100vw"
                                className="object-cover"
                            />
                        </div>
                        <span className="absolute top-4 left-4 bg-accent-premium text-black text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md">
                            Feito na B&amp;B 3D
                        </span>
                    </figure>
                    <div className="lg:col-span-2 text-center lg:text-left">
                        <h2 id="feito-aqui-3d" className="scroll-mt-28 text-3xl md:text-4xl font-black text-industrial-950 uppercase tracking-tight mb-4">
                            Detalhe que aparece
                        </h2>
                        <div className="w-24 h-1 bg-accent-premium mx-auto lg:mx-0 mb-6" />
                        <p className="text-industrial-600 font-medium leading-relaxed mb-4">
                            Este biplano em miniatura saiu da nossa impressora: asas, hélice, trem de pouso e janelas em peças separadas, montadas e conferidas.
                        </p>
                        <p className="text-industrial-500 text-sm leading-relaxed">
                            O mesmo cuidado vale para a sua peça, seja um mascote, uma maquete ou a tampa que ninguém vende mais.
                        </p>
                    </div>
                </div>
            </section>

            {/* Modelagem a partir da foto */}
            <section className="py-20 bg-white" aria-labelledby="modelagem-3d">
                <div className="container mx-auto px-4 max-w-6xl">
                    <Titulo id="modelagem-3d" sub="Não precisa ter o arquivo 3D. Com fotos e medidas da peça, a gente desenha o modelo, mostra para você e só depois imprime.">
                        Modelagem a partir da foto
                    </Titulo>
                    <div className="grid lg:grid-cols-5 gap-10 items-center">
                        <div className="lg:col-span-3">
                            <figure className="relative">
                                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl ring-1 ring-industrial-200">
                                    <Image
                                        src={`${IMG}/modelagem-capa-guidao.jpg`}
                                        alt="Modelo 3D da capa de guidão de moto Road Glide 2024, desenhado a partir de fotos"
                                        fill
                                        sizes="(min-width: 1024px) 680px, 100vw"
                                        className="object-cover"
                                    />
                                </div>
                                <span className="absolute top-4 left-4 bg-accent-premium text-black text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md">
                                    Modelado na B&amp;B 3D
                                </span>
                            </figure>
                            <div className="grid grid-cols-2 gap-4 mt-4">
                                {[
                                    { src: "modelagem-capa-metades.jpg", alt: "As duas metades do modelo 3D da capa de guidão, separadas como na peça original" },
                                    { src: "modelagem-capa-dentro.jpg", alt: "Lado de dentro do modelo 3D da capa de guidão, com encaixes e pinos" },
                                ].map((m) => (
                                    <div key={m.src} className="relative aspect-[4/3] rounded-xl overflow-hidden ring-1 ring-industrial-200">
                                        <Image src={`${IMG}/${m.src}`} alt={m.alt} fill sizes="(min-width: 1024px) 330px, 50vw" className="object-cover" />
                                    </div>
                                ))}
                            </div>
                            <p className="text-[11px] text-industrial-400 mt-3">Imagens do modelo 3D, antes da impressão.</p>
                        </div>
                        <div className="lg:col-span-2">
                            <h3 className="font-black text-industrial-950 uppercase mb-3">Capa de guidão de moto Road Glide 2024</h3>
                            <p className="text-industrial-600 font-medium leading-relaxed mb-6">
                                O cliente não tinha a peça nem o desenho. Modelamos só a partir de fotos: duas metades como a original, com encaixes e furação.
                            </p>
                            <ol className="space-y-4 mb-6">
                                {[
                                    { n: "1", t: "Você manda fotos e medidas", d: "Várias fotos da peça, de ângulos diferentes, com uma régua ou objeto de medida conhecida." },
                                    { n: "2", t: "A gente desenha o modelo 3D", d: "Você vê o modelo antes de imprimir e pede ajuste se precisar." },
                                    { n: "3", t: "Aprovado, a peça é impressa", d: "Em PLA ou PETG, com a medida conferida antes da entrega." },
                                ].map((s) => (
                                    <li key={s.n} className="flex gap-4">
                                        <span className="shrink-0 size-8 bg-industrial-950 text-white rounded-lg flex items-center justify-center text-sm font-black">{s.n}</span>
                                        <div>
                                            <p className="font-black text-industrial-950 uppercase text-sm">{s.t}</p>
                                            <p className="text-industrial-500 text-sm leading-relaxed">{s.d}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                            <p className="text-industrial-500 text-sm leading-relaxed">A modelagem entra no mesmo orçamento da impressão.</p>
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-5 gap-10 items-center mt-16">
                        <figure className="relative lg:col-span-3 lg:order-2">
                            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl ring-1 ring-industrial-200">
                                <Image
                                    src={`${IMG}/modelagem-barco.jpg`}
                                    alt="Modelo 3D de um barco com casco creme, teto vermelho e corrimãos, sobre base com o nome"
                                    fill
                                    sizes="(min-width: 1024px) 680px, 100vw"
                                    className="object-cover"
                                />
                            </div>
                            <span className="absolute top-4 left-4 bg-accent-premium text-black text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md">
                                Modelado na B&amp;B 3D
                            </span>
                        </figure>
                        <div className="lg:col-span-2">
                            <h3 className="font-black text-industrial-950 uppercase mb-3">Barco em miniatura, 35 cm</h3>
                            <p className="text-industrial-600 font-medium leading-relaxed mb-4">
                                Projeto feito a partir de uma única foto: casco, cabine, corrimãos e o nome no casco e na base.
                            </p>
                            <p className="text-industrial-500 text-sm leading-relaxed">
                                Maior que a mesa da impressora, foi dividido em peças para imprimir e montar. Imagem do modelo 3D, antes da impressão.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Limites, com a impressora rodando */}
            <section className="relative py-20 bg-industrial-950 overflow-hidden" aria-labelledby="limites-3d">
                <Image
                    src={`${IMG}/impressora-trajetoria.jpg`}
                    alt=""
                    fill
                    sizes="100vw"
                    className="object-cover opacity-25"
                    aria-hidden="true"
                />
                <div className="container mx-auto px-4 max-w-5xl relative z-10">
                    <Titulo id="limites-3d" escuro sub="Antes de pedir, confira se a sua peça cabe nestes limites. Se tiver dúvida, mande a foto que a gente avalia.">
                        Limites da nossa impressora
                    </Titulo>
                    <div className="grid sm:grid-cols-3 gap-6">
                        {[
                            { icon: <Box />, title: "Tamanho máximo", desc: "256 x 256 x 256 mm por peça. Peça maior só é feita dividida em partes e montada, se o desenho permitir." },
                            { icon: <Layers />, title: "Materiais", desc: "PLA e PETG. Não fazemos resina nem metal." },
                            { icon: <Crosshair />, title: "Bico de 0,4 mm", desc: "Detalhe muito fino tem limite: texto miúdo, paredes finas e arestas muito delicadas podem não sair." },
                        ].map((item) => (
                            <div key={item.title} className="bg-white/95 backdrop-blur border border-white/20 rounded-2xl p-8">
                                <div className="size-12 bg-accent-premium text-black rounded-lg flex items-center justify-center mb-6">{item.icon}</div>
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
                    <Titulo
                        id="diferenciais-3d"
                        sub="A B&B é uma indústria metalúrgica com engenharia própria. A impressão 3D segue o mesmo rigor: medida conferida antes de entregar."
                    >
                        Feito dentro de uma fábrica
                    </Titulo>
                    <div className="grid sm:grid-cols-3 gap-6">
                        {[
                            { icon: <Ruler />, title: "Conferência de medida", desc: "A peça é medida e comparada com a sua referência antes da entrega." },
                            { icon: <Layers />, title: "PLA e PETG", desc: "PLA para peças gerais e protótipos; PETG quando a peça pede mais resistência." },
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

            {/* Perguntas frequentes */}
            <section className="py-20 bg-industrial-50" aria-labelledby="faq-3d">
                <div className="container mx-auto px-4 max-w-3xl">
                    <Titulo id="faq-3d">Perguntas frequentes</Titulo>
                    <div className="space-y-3">
                        {FAQ.map((f) => (
                            <details key={f.q} className="group bg-white border border-industrial-200 rounded-xl p-5 open:border-accent-premium">
                                <summary className="cursor-pointer list-none flex justify-between items-center gap-4 font-black text-industrial-950 uppercase text-sm">
                                    {f.q}
                                    <span className="text-accent-dark text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                                </summary>
                                <p className="text-industrial-600 text-sm leading-relaxed mt-3">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Retirada */}
            <section className="py-12 bg-white" aria-labelledby="retirada-3d">
                <div className="container mx-auto px-4 max-w-3xl text-center">
                    <h2 id="retirada-3d" className="scroll-mt-28 text-sm font-black text-industrial-950 uppercase tracking-widest mb-3">Retirada na fábrica</h2>
                    <address className="not-italic text-industrial-600 font-medium">
                        Rua CV-10, 204, Qd 26 Lt 02, Residencial Center Ville<br />
                        Goiânia-GO · CEP 74369-035
                    </address>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-20 md:py-28 bg-industrial-950 relative overflow-hidden" aria-labelledby="cta-3d">
                <div className="container mx-auto px-4 text-center space-y-8 relative z-10">
                    <h2 id="cta-3d" className="scroll-mt-28 text-4xl md:text-6xl font-black text-white uppercase leading-none tracking-tighter">
                        TEM UMA PEÇA<br />
                        <span className="text-accent-premium">PARA IMPRIMIR?</span>
                    </h2>
                    <p className="text-industrial-400 font-medium text-lg max-w-xl mx-auto">
                        Mande a foto ou o arquivo da peça e receba o orçamento com prazo.
                    </p>
                    <AvisoSoEncomenda className="max-w-xl mx-auto border border-industrial-700" />
                    <CtaLink source="lp_impressao_3d_footer" label="CTA final" className={CTA_AMARELO}>
                        <Phone className="size-5" aria-hidden="true" />
                        FALAR PELO WHATSAPP
                    </CtaLink>
                </div>
            </section>
        </main>
    )
}
