import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import {
    ArrowRight,
    Building2,
    ClipboardCheck,
    Download,
    Factory,
    FileText,
    Landmark,
    MessageCircle,
    Paintbrush,
    ShieldCheck,
    Truck,
    Wrench,
    Zap,
} from "lucide-react"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { SeoProductGallery } from "@/components/seo/seo-product-gallery"
import { SchemaOrg } from "@/components/seo/schema-org"
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp"
import { WhatsAppLink } from "@/components/ui/whatsapp-link"
import {
    SITE_URL,
    createBreadcrumbSchema,
    createFaqSchema,
    createImageSchemas,
    createItemListSchema,
    createSchemaGraph,
    createWebPageSchema,
} from "@/lib/seo/schema"

const pageUrl = "https://bebiluminacao.com.br/produtos/braco-para-luminaria-publica"
const pageDescription =
    "Braço para luminária pública em aço: braços retos, curvos e suportes para postes, ruas, praças e condomínios com orçamento técnico B&B."
const whatsappMessage =
    "Olá, vim pela página de braço para luminária pública e quero solicitar um orçamento técnico."
const heroImage = "https://bebiluminacao.com.br/api/media/file/braco-reto-luminaria.png"
const backgroundImage = "/images/seo/postes-metalicos/praca-iluminada-luminaria-redonda.jpg"
const productGallery = [
    {
        src: "https://bebiluminacao.com.br/api/media/file/braco-reto-luminaria.png",
        alt: "Braço reto metálico para luminária pública em poste de iluminação",
        title: "Braço reto para luminária",
    },
    {
        src: "https://bebiluminacao.com.br/api/media/file/braco-curvo-luminaria.png",
        alt: "Braço curvo metálico para luminária pública e vias urbanas",
        title: "Braço curvo para luminária",
    },
    {
        src: "https://bebiluminacao.com.br/api/media/file/suporte-1-luminaria.png",
        alt: "Suporte metálico para uma luminária pública",
        title: "Suporte para uma luminária",
    },
    {
        src: "https://bebiluminacao.com.br/api/media/file/suporte-2-luminarias.png",
        alt: "Suporte metálico para duas luminárias públicas",
        title: "Suporte para duas luminárias",
    },
    {
        src: "https://bebiluminacao.com.br/api/media/file/suporte-4-luminarias.png",
        alt: "Suporte metálico para quatro luminárias em área ampla",
        title: "Suporte para quatro luminárias",
    },
]

const heroProofs = [
    "Braço reto, curvo e suporte",
    "Compatibilidade com poste e luminária",
    "Galvanizado ou pintado sob especificação",
]

export const metadata: Metadata = {
    title: {
        absolute: "Braço para Luminária Pública | Fabricante B&B",
    },
    description: pageDescription,
    alternates: {
        canonical: pageUrl,
    },
    openGraph: {
        title: "Braço para Luminária Pública | Fabricante B&B",
        description: pageDescription,
        url: pageUrl,
        type: "website",
        images: [
            {
                url: heroImage,
                width: 1200,
                height: 630,
                alt: "Braço metálico para luminária pública",
            },
        ],
    },
}

const productModels = [
    {
        title: "Braço reto",
        use: "Postes, ruas e áreas objetivas",
        description:
            "Opção para quando a luminária precisa de afastamento controlado e leitura visual simples no conjunto.",
        image: "https://bebiluminacao.com.br/api/media/file/braco-reto-luminaria.png",
    },
    {
        title: "Braço curvo",
        use: "Vias, calcadas e praças",
        description:
            "Alternativa para projetos que pedem avanço com desenho curvo e compatibilização visual com o poste.",
        image: "https://bebiluminacao.com.br/api/media/file/braco-curvo-luminaria.png",
    },
    {
        title: "Suporte para luminária",
        use: "Um ou mais pontos de luz",
        description:
            "Solução para fixar uma ou mais luminárias conforme poste, carga, posição e desenho do projeto.",
        image: "https://bebiluminacao.com.br/api/media/file/suporte-2-luminarias.png",
    },
]

const supportImages = [
    {
        title: "Braço reto",
        image: "https://bebiluminacao.com.br/api/media/file/braco-reto-luminaria.png",
    },
    {
        title: "Braço curvo",
        image: "https://bebiluminacao.com.br/api/media/file/braco-curvo-luminaria.png",
    },
    {
        title: "Suporte 1 luminária",
        image: "https://bebiluminacao.com.br/api/media/file/suporte-1-luminaria.png",
    },
    {
        title: "Suporte 2 luminárias",
        image: "https://bebiluminacao.com.br/api/media/file/suporte-2-luminarias.png",
    },
]

const highlights = [
    {
        title: "Compatibilidade",
        description: "Definição por poste, luminária, diâmetro, fixação e necessidade de avanço.",
        icon: Wrench,
    },
    {
        title: "Orçamento técnico",
        description: "Compra orientada por medida, quantidade, aplicação, cidade de entrega e prazo.",
        icon: ClipboardCheck,
    },
    {
        title: "Acabamento",
        description: "Galvanização, pintura eletrostática ou acabamento sob especificação do projeto.",
        icon: ShieldCheck,
    },
    {
        title: "Entrega nacional",
        description: "Fabrica em Goiânia como prova operacional, com atendimento para todo o Brasil.",
        icon: Truck,
    },
]

const specificationRows = [
    ["Diâmetro", "Confirmado conforme poste, encaixe, fixação e luminária especificada."],
    ["Avanço", "Definido pelo afastamento desejado da luminária e pela área que precisa receber luz."],
    ["Inclinação", "Ajustada conforme modelo, luminária, fotometria e leitura do projeto."],
    ["Fixação", "Compatibilizada com poste metálico, base, sapata, parafusos ou suporte indicado."],
    ["Acabamento", "Galvanização, pintura eletrostática ou pintura sob especificação do ambiente."],
    ["Compra", "Orçamento com modelo, quantidade, cidade/UF, prazo, acabamento e memorial quando existir."],
]

const decisionRows = [
    ["Braço reto", "Projetos com geometria objetiva", "Quando a luminária precisa avançar de forma simples em relação ao poste."],
    ["Braço curvo", "Ruas, praças, calcadas e áreas urbanas", "Quando o projeto pede avanço com desenho curvo ou leitura visual mais urbana."],
    ["Com sapata", "Compatibilização com poste e fixação", "Quando a fixação precisa distribuir carga e facilitar montagem conforme desenho."],
    ["Suporte múltiplo", "Praças, pátios e áreas amplas", "Quando ha necessidade de uma ou mais luminárias no mesmo conjunto."],
    ["Sob medida", "Obras, memoriais e reposição técnica", "Quando o projeto exige compatibilidade com poste, luminária ou padrão já definido."],
]

const applicationCards = [
    {
        title: "Iluminação pública",
        description: "Ruas, avenidas, praças e obras urbanas com necessidade de padrão técnico repetivel.",
        href: "/postes-para-iluminacao-publica",
        icon: Landmark,
    },
    {
        title: "Condomínios",
        description: "Áreas internas, acessos, estacionamentos e circulação com acabamento padronizado.",
        href: "/postes-metalicos",
        icon: ShieldCheck,
    },
    {
        title: "Loteamentos",
        description: "Fornecimento em volume com suporte para escolha de poste, braço e luminária.",
        href: "/postes-metalicos",
        icon: Building2,
    },
    {
        title: "Pátios e industrias",
        description: "Áreas operacionais que pedem robustez, compatibilidade e manutenção planejada.",
        href: "/postes-metalicos",
        icon: Factory,
    },
]

const finishOptions = [
    {
        title: "Galvanizado",
        description: "Indicado quando o ambiente exige proteção contra corrosão e durabilidade externa.",
        icon: ShieldCheck,
    },
    {
        title: "Pintura eletrostática",
        description: "Usada para padronização visual, identidade do empreendimento e acabamento adicional.",
        icon: Paintbrush,
    },
    {
        title: "Sob especificação",
        description: "Definido conforme memorial, ambiente, luminária, volume, prazo e padrão de obra.",
        icon: FileText,
    },
]

const primaryInternalLinks = [
    {
        label: "Postes para iluminação pública",
        href: "/postes-para-iluminacao-publica",
        icon: Landmark,
    },
    {
        label: "Postes metálicos compatíveis",
        href: "/postes-metalicos",
        icon: Zap,
    },
]

const secondaryInternalLinks = [
    ["Suporte para luminária pública", "/produtos/suporte-para-luminaria-publica"],
    ["Chumbador para poste metálico", "/produtos/chumbador-para-poste-metalico"],
    ["Poste teleconico", "/produtos/poste-teleconico"],
    ["Suporte para luminária pública", "/produtos/suporte-para-luminaria-publica"],
    ["Catálogos e downloads", "/downloads"],
]

const faq = [
    {
        question: "O que é um braço para luminária pública?",
        answer:
            "E o acessório metálico que posiciona a luminária em relação ao poste, definindo avanço, fixação, alinhamento e compatibilidade do conjunto de iluminação.",
    },
    {
        question: "A B&B fornece braço reto, curvo e suporte para luminária?",
        answer:
            "Sim. A página organiza braços retos, braços curvos e suportes para orientar a conversa técnica antes do orçamento.",
    },
    {
        question: "Como escolher a medida do braço para luminária?",
        answer:
            "A medida depende do poste, da luminária, do avanço desejado, da área de cobertura, da fixação e do memorial técnico quando existir.",
    },
    {
        question: "O braço precisa ser galvanizado?",
        answer:
            "A galvanização e uma opção importante para ambientes externos e maior durabilidade. A definição final depende do ambiente, acabamento desejado e especificação do projeto.",
    },
    {
        question: "Quais dados enviar para cotar?",
        answer:
            "Envie modelo desejado, quantidade, cidade e UF, poste onde será instalado, luminária, avanço ou medida desejada, acabamento, prazo e, se houver, desenho ou memorial.",
    },
]

function getSchema() {
    return createSchemaGraph([
        createWebPageSchema({
            url: pageUrl,
            name: "Braço para Luminária Pública",
            description: pageDescription,
        }),
        createBreadcrumbSchema(pageUrl, [
            { name: "Inicio", item: SITE_URL },
            { name: "Produtos", item: `${SITE_URL}/produtos` },
            { name: "Braço para Luminária Pública", item: pageUrl },
        ]),
        createItemListSchema({
            id: `${pageUrl}#modelos`,
            name: "Modelos de braço e suporte para luminária pública",
            items: productModels.map((model) => ({
                name: model.title,
                description: model.description,
            })),
        }),
        ...createImageSchemas(productGallery),
        createFaqSchema(pageUrl, faq),
    ])
}

function SectionLabel({ children }: { children: ReactNode }) {
    return (
        <p className="text-[11px] font-black uppercase tracking-[0.24em] text-accent-dark">
            {children}
        </p>
    )
}

export default function BracoParaLuminariaPublicaPage() {
    return (
        <main className="min-h-screen bg-white text-industrial-950">
            <SchemaOrg id="braco-luminaria-publica-schema" data={getSchema()} />
            <Header />
            <div className="hidden md:block">
                <FloatingWhatsApp message={whatsappMessage} />
            </div>

            <section className="relative overflow-hidden bg-industrial-950 pt-28 md:pt-36">
                <div className="absolute inset-0" aria-hidden="true">
                    <Image
                        src={backgroundImage}
                        alt=""
                        fill
                        priority
                        className="object-cover opacity-65"
                        sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-industrial-950 via-industrial-950/84 to-industrial-950/32" />
                    <div className="absolute inset-0 bg-gradient-to-t from-industrial-950 via-transparent to-industrial-950/20" />
                </div>

                <div className="pointer-events-none absolute bottom-0 right-0 hidden h-[76%] w-[42%] md:block" aria-hidden="true">
                    <Image
                        src={heroImage}
                        alt=""
                        fill
                        priority
                        className="object-contain object-bottom opacity-95 drop-shadow-2xl"
                        sizes="42vw"
                    />
                </div>

                <div className="container relative z-10 mx-auto px-4 pb-20 pt-12 md:pb-28">
                    <div className="max-w-4xl">
                        <div className="mb-6 inline-flex items-center gap-3 border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.22em] text-white rounded-md">
                            <Wrench className="size-4 text-accent-premium" aria-hidden="true" />
                            Acessório para postes e luminárias
                        </div>
                        <h1 className="max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-tight text-white md:text-6xl lg:text-7xl">
                            <span className="block">Braço para</span>
                            <span className="block">Luminária Pública</span>
                        </h1>
                        <p className="mt-8 max-w-3xl text-base font-medium leading-relaxed text-industrial-200 md:text-xl">
                            Braços e suportes metálicos para compatibilizar luminárias com postes de iluminação pública,
                            ruas, avenidas, praças, condomínios, estacionamentos e áreas industriais, com cotação por
                            medida, quantidade e acabamento.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                            {heroProofs.map((proof) => (
                                <span
                                    key={proof}
                                    className="rounded-md border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-black uppercase tracking-widest text-white"
                                >
                                    {proof}
                                </span>
                            ))}
                        </div>
                        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                            <WhatsAppLink
                                message={whatsappMessage}
                                className="inline-flex h-14 items-center justify-center gap-3 bg-accent-premium px-7 text-xs font-black uppercase tracking-widest text-industrial-950 transition-colors hover:bg-yellow-300 rounded-lg"
                                aria-label="Solicitar orçamento de braço para luminária pública pelo WhatsApp"
                            >
                                <MessageCircle className="size-5" aria-hidden="true" />
                                Solicitar orçamento
                            </WhatsAppLink>
                            <Link
                                href="/downloads"
                                className="inline-flex h-14 items-center justify-center gap-3 border border-white/25 px-7 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-industrial-950 rounded-lg"
                            >
                                <Download className="size-5" aria-hidden="true" />
                                Baixar catálogos
                            </Link>
                        </div>
                    </div>

                    <div className="mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 md:hidden">
                        {supportImages.map((item) => (
                            <div key={item.title} className="border border-white/15 bg-white/90 p-3 rounded-lg">
                                <div className="relative aspect-square">
                                    <Image src={item.image} alt={item.title} fill className="object-contain" sizes="25vw" />
                                </div>
                                <p className="mt-2 text-center text-[9px] font-black uppercase tracking-widest text-industrial-700">
                                    {item.title}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="border-b border-industrial-200 bg-industrial-50 py-8">
                <div className="container mx-auto grid gap-4 px-4 md:grid-cols-4">
                    {highlights.map((item) => {
                        const Icon = item.icon
                        return (
                            <div key={item.title} className="flex items-start gap-4 bg-white p-5 rounded-2xl">
                                <div className="flex size-11 shrink-0 items-center justify-center bg-industrial-950 text-accent-premium rounded-lg">
                                    <Icon className="size-5" aria-hidden="true" />
                                </div>
                                <div>
                                    <h2 className="text-sm font-black uppercase tracking-widest">{item.title}</h2>
                                    <p className="mt-2 text-sm leading-relaxed text-industrial-600">{item.description}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </section>

            <section className="py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                    <div className="space-y-6">
                        <SectionLabel>Produto técnico</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            O braço define avanço, fixação e compatibilidade
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600 md:text-lg">
                            Na prática, o braço para luminária pública conecta o poste, a luminária e a área que precisa
                            receber luz. A escolha errada gera retrabalho em compra, instalação e manutenção.
                        </p>
                        <p className="text-base leading-relaxed text-industrial-600 md:text-lg">
                            A B&B organiza a cotação com foco no conjunto: tipo de poste, luminária, avanço, fixação,
                            acabamento, quantidade, cidade de entrega e prazo.
                        </p>
                    </div>

                    <div className="grid gap-4">
                        {specificationRows.map(([label, value]) => (
                            <div key={label} className="grid border border-industrial-200 md:grid-cols-[180px_1fr] rounded-2xl overflow-hidden">
                                <div className="bg-industrial-50 px-5 py-4 text-xs font-black uppercase tracking-widest text-industrial-600">
                                    {label}
                                </div>
                                <div className="px-5 py-4 text-sm font-medium leading-relaxed text-industrial-800">
                                    {value}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-industrial-950 py-20 text-white md:py-28">
                <div className="container mx-auto px-4">
                    <div className="mb-12 max-w-3xl space-y-5">
                        <SectionLabel>Modelos</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Braço reto, braço curvo e suportes
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-300">
                            O modelo deve seguir o poste, a luminária, a área de cobertura e a forma de fixação prevista
                            em obra.
                        </p>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {productModels.map((model) => (
                            <div key={model.title} className="border border-white/15 bg-white/5 rounded-2xl overflow-hidden">
                                <div className="relative aspect-[4/3] bg-white p-6">
                                    <Image
                                        src={model.image}
                                        alt={model.title}
                                        fill
                                        className="object-contain p-5"
                                        sizes="(min-width: 768px) 33vw, 100vw"
                                    />
                                </div>
                                <div className="p-6">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-accent-premium">
                                        {model.use}
                                    </p>
                                    <h3 className="mt-3 text-lg font-black uppercase tracking-tight text-white">
                                        {model.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-industrial-300">{model.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <SeoProductGallery
                title="Galeria de braços e suportes para luminária"
                description="Imagens para diferenciar braço reto, braço curvo e suportes de uma ou mais luminárias na compra técnica do conjunto poste, braço e luminária."
                images={productGallery}
                imageClassName="object-contain p-5"
            />

            <section className="py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Escolha técnica</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Como sair da busca genérica para a especificação
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Antes de comparar preço, vale confirmar o tipo de braço, a fixação, o acabamento e a
                            compatibilidade com poste e luminária.
                        </p>
                    </div>
                    <div className="overflow-hidden border border-industrial-200 rounded-2xl">
                        {decisionRows.map(([item, use, criterion]) => (
                            <div key={item} className="grid border-b border-industrial-200 last:border-b-0 md:grid-cols-[180px_1fr_1fr]">
                                <div className="bg-industrial-50 px-5 py-4 text-xs font-black uppercase tracking-widest text-industrial-600">
                                    {item}
                                </div>
                                <div className="px-5 py-4 text-sm font-medium leading-relaxed text-industrial-800">
                                    {use}
                                </div>
                                <div className="px-5 py-4 text-sm font-medium leading-relaxed text-industrial-800">
                                    {criterion}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Compatibilidade</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            O acessório precisa conversar com o poste e a luminária
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            O braço não deve ser tratado isoladamente. Ele depende da estrutura onde será instalado, do
                            peso e encaixe da luminária, do avanço desejado e das condições do ambiente.
                        </p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        {supportImages.map((item) => (
                            <div key={item.title} className="border border-industrial-200 bg-white p-5 rounded-2xl">
                                <div className="relative aspect-[4/3]">
                                    <Image src={item.image} alt={item.title} fill className="object-contain" sizes="(min-width: 768px) 50vw, 100vw" />
                                </div>
                                <h3 className="mt-4 text-sm font-black uppercase tracking-widest text-industrial-950">
                                    {item.title}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-28">
                <div className="container mx-auto px-4">
                    <div className="mb-12 max-w-3xl space-y-5">
                        <SectionLabel>Aplicações</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Onde braços e suportes entram no projeto
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            A página aprofunda o acessório e conecta o comprador aos hubs de aplicação, fabricante,
                            postes e catálogos.
                        </p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-4">
                        {applicationCards.map((card) => {
                            const Icon = card.icon
                            return (
                                <Link
                                    key={card.title}
                                    href={card.href}
                                    className="group border border-industrial-200 p-6 transition-colors hover:border-industrial-950 rounded-2xl"
                                >
                                    <div className="mb-6 flex size-12 items-center justify-center bg-industrial-950 text-accent-premium rounded-lg">
                                        <Icon className="size-6" aria-hidden="true" />
                                    </div>
                                    <h3 className="text-base font-black uppercase tracking-tight text-industrial-950">
                                        {card.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-industrial-600">{card.description}</p>
                                    <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-industrial-500 group-hover:text-industrial-950">
                                        Ver aplicação
                                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                    </span>
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Acabamento</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Galvanizado, pintado ou sob especificação
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            A decisão deve considerar corrosão, ambiente externo, padrão visual, manutenção e memorial do
                            projeto.
                        </p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                        {finishOptions.map((item) => {
                            const Icon = item.icon
                            return (
                                <div key={item.title} className="border border-industrial-200 bg-white p-6 rounded-2xl">
                                    <div className="mb-6 flex size-12 items-center justify-center bg-industrial-950 text-accent-premium rounded-lg">
                                        <Icon className="size-6" aria-hidden="true" />
                                    </div>
                                    <h3 className="text-base font-black uppercase tracking-tight text-industrial-950">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-industrial-600">{item.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section className="bg-industrial-950 py-20 text-white md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Downloads</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Catalogo geral e briefing para cotação
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-300">
                            Enquanto datasheets específicos de braços não forem confirmados no pacote local, o catalogo
                            geral serve como ponto de partida e a especificação final fica no orçamento técnico.
                        </p>
                    </div>
                    <div className="grid gap-3">
                        <Link
                            href="/downloads"
                            className="group flex items-center justify-between gap-4 border border-white/10 bg-white/5 p-5 text-sm font-black uppercase tracking-widest text-white transition-colors hover:border-accent-premium rounded-lg"
                        >
                            <span className="inline-flex items-center gap-3">
                                <Download className="size-5 text-accent-premium" aria-hidden="true" />
                                Ver catálogos e downloads
                            </span>
                            <ArrowRight className="size-4 shrink-0 text-accent-premium transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                        <a
                            href="/downloads/catalogo-bb-iluminacao.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between gap-4 border border-white/10 bg-white/5 p-5 text-sm font-black uppercase tracking-widest text-white transition-colors hover:border-accent-premium rounded-lg"
                        >
                            Catalogo geral B&B
                            <ArrowRight className="size-4 shrink-0 text-accent-premium transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </section>

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[1fr_1fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Perguntas frequentes</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Duvidas comuns sobre braços para luminária
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Respostas objetivas para compras, engenharia e instalação antes do pedido de orçamento.
                        </p>
                    </div>
                    <div className="space-y-4">
                        {faq.map((item) => (
                            <details key={item.question} className="group border border-industrial-200 bg-white p-6 rounded-2xl" open={item === faq[0]}>
                                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-black uppercase text-industrial-950">
                                    {item.question}
                                    <span className="text-accent-dark transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                                </summary>
                                <p className="mt-4 text-sm leading-relaxed text-industrial-600">{item.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-accent-premium py-16 md:py-20">
                <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[1fr_auto] lg:items-center">
                    <div>
                        <h2 className="text-3xl font-black uppercase leading-tight text-industrial-950 md:text-5xl">
                            Envie as medidas para cotar braços e suportes
                        </h2>
                        <p className="mt-4 max-w-3xl text-base font-bold leading-relaxed text-industrial-800">
                            Informe modelo, quantidade, poste, luminária, avanço desejado, acabamento, cidade/UF e prazo.
                            Se houver desenho ou memorial, envie junto.
                        </p>
                    </div>
                    <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                        <WhatsAppLink
                            message={whatsappMessage}
                            className="inline-flex h-14 items-center justify-center gap-3 bg-industrial-950 px-7 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-industrial-800 rounded-lg"
                            aria-label="Falar com especialista sobre braço para luminária pública"
                        >
                            <MessageCircle className="size-5" aria-hidden="true" />
                            Falar com especialista
                        </WhatsAppLink>
                        <Link
                            href="/downloads"
                            className="inline-flex h-14 items-center justify-center gap-3 border-2 border-industrial-950 px-7 text-xs font-black uppercase tracking-widest text-industrial-950 transition-colors hover:bg-white rounded-lg"
                        >
                            <Download className="size-5" aria-hidden="true" />
                            Baixar catálogos
                        </Link>
                    </div>
                </div>
            </section>

            <section className="border-b border-industrial-200 bg-white py-10">
                <div className="container mx-auto grid gap-4 px-4 md:grid-cols-3">
                    {primaryInternalLinks.map(({ label, href, icon: Icon }) => (
                        <Link key={href} href={href} className="flex items-center gap-4 border border-industrial-200 p-5 hover:border-industrial-950 rounded-lg">
                            <Icon className="size-6 text-accent-dark" aria-hidden="true" />
                            <span className="text-sm font-black uppercase tracking-widest">{label}</span>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="bg-white py-10">
                <div className="container mx-auto grid gap-3 px-4 sm:grid-cols-2 lg:grid-cols-3">
                    {secondaryInternalLinks.map(([label, href]) => (
                        <Link
                            key={href}
                            href={href}
                            className="group flex items-center justify-between gap-4 border border-industrial-200 p-5 text-sm font-black uppercase tracking-widest text-industrial-800 transition-colors hover:border-industrial-950 rounded-lg"
                        >
                            {label}
                            <ArrowRight className="size-4 shrink-0 text-accent-dark transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    )
}
