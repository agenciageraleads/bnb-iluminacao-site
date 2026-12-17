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
    Ruler,
    ShieldCheck,
    Truck,
    Zap,
} from "lucide-react"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { SeoProductGallery } from "@/components/seo/seo-product-gallery"
import { SchemaOrg } from "@/components/seo/schema-org"
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp"
import { WhatsAppLink } from "@/components/ui/whatsapp-link"
import { TrackedContactLink } from "@/lib/lead-tracking"
import { createSeoImage } from "@/lib/seo/images"
import {
    SITE_URL,
    createBreadcrumbSchema,
    createFaqSchema,
    createImageSchemas,
    createItemListSchema,
    createSchemaGraph,
    createWebPageSchema,
} from "@/lib/seo/schema"

const pageUrl = "https://bebiluminacao.com.br/produtos/poste-teleconico"
const pageDescription =
    "Poste teleconico galvanizado, reto, curvo, flangeado ou engastado para iluminação pública, avenidas, condomínios e estacionamentos. Orçamento B&B."
const whatsappMessage =
    "Olá, vim pela página de poste teleconico e quero solicitar um orçamento técnico."
const heroImage = "/images/produtos/poste-reto-avenida-dia.png"
const productGallery = [
    createSeoImage("posteRetoAvenidaDia", {
        alt: "Poste teleconico reto para avenida e iluminação pública",
        title: "Poste teleconico reto",
    }),
    createSeoImage("viaIluminadaPosteTeleconicoReto", {
        alt: "Poste teleconico reto em via pública iluminada a noite",
        title: "Poste teleconico reto em via",
    }),
    createSeoImage("viaIluminadaPosteTeleconicoCurvo", {
        alt: "Postes teleconicos curvos em via pública com iluminação noturna",
        title: "Poste teleconico curvo em via",
    }),
    createSeoImage("posteMetalicoCurvoInstaladoViaUrbana", {
        alt: "Poste metálico curvo instalado em via urbana com rede aérea ao fundo",
        title: "Poste curvo instalado",
    }),
]

export const metadata: Metadata = {
    title: {
        absolute: "Poste Teleconico Galvanizado Reto e Curvo | B&B",
    },
    description: pageDescription,
    alternates: {
        canonical: pageUrl,
    },
    openGraph: {
        title: "Poste Teleconico Galvanizado Reto e Curvo | B&B",
        description: pageDescription,
        url: pageUrl,
        type: "website",
        images: [
            {
                url: `https://bebiluminacao.com.br${heroImage}`,
                width: 1200,
                height: 630,
                alt: "Poste metálico para iluminação urbana",
            },
        ],
    },
}

const highlights = [
    {
        title: "Reto ou curvo",
        description: "Escolha conforme avanço da luminária, área de cobertura e leitura visual do projeto.",
        icon: Ruler,
    },
    {
        title: "Engastado ou flangeado",
        description: "Fixação definida junto ao projeto civil, base, fundação, chumbadores e local de instalação.",
        icon: ClipboardCheck,
    },
    {
        title: "Acabamento técnico",
        description: "Galvanização, pintura eletrostática ou pintura sob especificação conforme ambiente e memorial.",
        icon: ShieldCheck,
    },
    {
        title: "Atendimento nacional",
        description: "Fabrica em Goiânia como prova de origem, com atendimento para projetos em todo o Brasil.",
        icon: Truck,
    },
]

const modelOptions = [
    {
        title: "Poste teleconico reto (TR)",
        use: "Vias, pátios e estacionamentos",
        description:
            "Solução de geometria objetiva para áreas que precisam de poste vertical, compatibilização de luminária e instalação limpa.",
        image: "/images/produtos/poste-reto-avenida-dia.png",
    },
    {
        title: "Poste teleconico curvo simples (TCS)",
        use: "Ruas, acessos e calcadas",
        description:
            "Aplicação indicada quando a luminária precisa avançar para um lado, ajudando a direcionar a iluminação sobre a via ou passagem.",
        image: "/images/produtos/poste-curvo-simples-rua-noite.png",
    },
    {
        title: "Poste teleconico curvo duplo (TCD)",
        use: "Avenidas e canteiros centrais",
        description:
            "Modelo usado quando o projeto pede iluminação em dois sentidos, especialmente em canteiros, avenidas e áreas amplas.",
        image: "/images/produtos/poste-curvo-duplo-avenida-dia.png",
    },
]

const specificationRows = [
    ["Aplicação", "Iluminação pública, loteamentos, condomínios, estacionamentos, pátios e áreas urbanas."],
    ["Formato", "Reto, curvo simples ou curvo duplo, conforme luminária, avanço e área de cobertura."],
    ["Fixação", "Engastado, flangeado, base e chumbadores conforme projeto civil e condição de instalação."],
    ["Acabamento", "Galvanização, pintura eletrostática ou pintura sob especificação do ambiente."],
    ["Altura", "Definida conforme estudo luminotecnico, local de aplicação, luminária e memoriais do projeto."],
    ["Compra", "Orçamento técnico com modelo, quantidade, cidade/UF, prazo, acabamento e documentos disponíveis."],
]

const decisionRows = [
    ["Reto", "Pátios, estacionamentos, condomínios e vias", "Quando o projeto pede linha objetiva e luminária no topo ou em suporte."],
    ["Curvo simples", "Ruas, acessos, calcadas e áreas laterais", "Quando o ponto de luz precisa avançar para um único lado."],
    ["Curvo duplo", "Avenidas, canteiros centrais e vias largas", "Quando o projeto precisa iluminar dois sentidos ou lados opostos."],
    ["Engastado", "Instalações com poste embutido no solo", "Quando o projeto civil prevê fundação para engastamento."],
    ["Flangeado", "Bases, lajes, chumbadores e áreas com manutenção prevista", "Quando a fixação precisa de base aparafusada conforme projeto."],
]

const searchIntentRows = [
    ["Poste teleconico", "Entender modelo, aplicação, altura, fixação e acabamento antes da cotação."],
    ["Postes teleconicos", "Comparar família de modelos para vias, loteamentos, condomínios e estacionamentos."],
    ["Poste teleconico galvanizado", "Validar acabamento para durabilidade e resistência em ambiente externo."],
    ["Fabricante de postes teleconicos", "Comprar com origem fabril, suporte técnico e atendimento nacional."],
    ["Postes teleconicos direto da fabrica", "Reduzir intermediação e alinhar modelo, fixação, acabamento e prazo antes da proposta."],
    ["Poste teleconico reto ou curvo", "Escolher geometria conforme luminária, avanço, via e manutenção."],
]

const complianceRows = [
    ["Material", "Aço carbono ou estrutural definido conforme projeto, altura, esforços e aplicação."],
    ["NBR 14744", "Referencia técnica para postes de aço quando aplicável ao escopo do produto."],
    ["NBR 6323", "Referencia para galvanização a fogo quando o projeto específica poste teleconico galvanizado."],
    ["Fixação", "Engastado ou flangeado conforme base, solo, chumbadores, manutenção e obra civil."],
    ["Briefing", "Modelo, altura, luminária, quantidade, cidade/UF, acabamento, prazo e memorial quando houver."],
]

const productLineRows = [
    ["TR", "Poste teleconico reto", "Pátios, estacionamentos, vias internas e aplicações com luminária no topo ou em suporte."],
    ["TCS", "Poste teleconico curvo simples", "Ruas, acessos, calcadas e vias onde o ponto de luz precisa avançar para um lado."],
    ["TCD", "Poste teleconico curvo duplo", "Avenidas, canteiros centrais e áreas onde o projeto precisa iluminar dois sentidos."],
    ["Engastado", "Fixação no solo", "Quando o projeto civil prevê parte do poste embutida na fundação."],
    ["Flangeado", "Base aparafusada", "Quando a instalação usa base, chumbadores e manutenção planejada."],
]

const finishOptions = [
    {
        title: "Poste teleconico galvanizado",
        description: "Alternativa para ambientes que exigem maior proteção contra corrosão e durabilidade operacional.",
        icon: ShieldCheck,
    },
    {
        title: "Pintura eletrostática",
        description: "Acabamento para padronização visual, identidade do empreendimento e proteção adicional.",
        icon: Paintbrush,
    },
    {
        title: "Sob especificação",
        description: "Definição conforme memorial, ambiente, volume, prazo, luminária, fixação e padrão do projeto.",
        icon: FileText,
    },
]

const applicationCards = [
    {
        title: "Iluminação pública",
        description: "Vias, avenidas, praças e áreas urbanas com necessidade de padrão técnico e repetibilidade.",
        href: "/postes-para-iluminacao-publica",
        icon: Landmark,
    },
    {
        title: "Loteamentos",
        description: "Projetos em volume que pedem padronização visual, prazo e suporte para especificação.",
        href: "/postes-para-loteamentos",
        icon: Building2,
    },
    {
        title: "Condomínios",
        description: "Aplicações residenciais e comerciais com combinação de durabilidade, acabamento e desenho urbano.",
        href: "/postes-para-condominios",
        icon: ShieldCheck,
    },
    {
        title: "Estacionamentos e áreas industriais",
        description: "Pátios, galpões, estacionamentos, acessos e circulação interna com demanda operacional.",
        href: "/postes-para-estacionamentos",
        icon: Factory,
    },
]

const downloadLinks = [
    {
        title: "Datasheet poste reto",
        href: "/downloads/datasheets/DATASHEET-BB-POSTE-RETO.pdf",
    },
    {
        title: "Datasheet poste curvo simples",
        href: "/downloads/datasheets/DATASHEET-BB-POSTE-CURVO-SIMPLES.pdf",
    },
    {
        title: "Datasheet poste curvo duplo",
        href: "/downloads/datasheets/DATASHEET-BB-POSTE-CURVO-DUPLO.pdf",
    },
]

const primaryInternalLinks = [
    {
        label: "Comparar modelos de postes",
        href: "/postes-metalicos",
        icon: Zap,
    },
    {
        label: "Aplicação em iluminação pública",
        href: "/postes-para-iluminacao-publica",
        icon: Landmark,
    },
]

const secondaryInternalLinks = [
    ["Postes para loteamentos", "/postes-para-loteamentos"],
    ["Postes para condomínios", "/postes-para-condominios"],
    ["Postes para praças", "/postes-para-pracas"],
    ["Postes para estacionamentos", "/postes-para-estacionamentos"],
    ["Altura de poste para iluminação pública", "/blog/altura-de-poste-para-iluminacao-publica"],
    ["Poste teleconico ou reto", "/blog/poste-teleconico-ou-reto"],
    ["Poste flangeado ou engastado", "/blog/poste-flangeado-ou-engastado"],
    ["Normas para postes de iluminação", "/blog/normas-para-postes-de-iluminacao"],
    ["Poste galvanizado ou pintado", "/blog/poste-galvanizado-ou-pintado"],
    ["Poste curvo simples", "/produtos/poste-curvo-simples"],
    ["Suporte para luminária pública", "/produtos/suporte-para-luminaria-publica"],
    ["Chumbador para poste metálico", "/produtos/chumbador-para-poste-metalico"],
    ["Poste curvo duplo", "/produtos/poste-curvo-duplo"],
    ["Poste metálico galvanizado", "/produtos/poste-metalico-galvanizado"],
    ["Catálogos e downloads", "/downloads"],
    ["Obras realizadas", "/obras"],
]

const faq = [
    {
        question: "O que é um poste teleconico?",
        answer:
            "E um poste metálico com geometria afunilada ao longo da altura, usado em projetos de iluminação urbana, vias, condomínios, loteamentos, praças, pátios e estacionamentos.",
    },
    {
        question: "A B&B trabalha com poste teleconico reto e curvo?",
        answer:
            "Sim. A página organiza os modelos reto, curvo simples e curvo duplo para orientar a conversa técnica antes do orçamento.",
    },
    {
        question: "Qual a diferença entre poste engastado e flangeado?",
        answer:
            "O engastado e instalado com parte do poste embutida na fundação. O flangeado utiliza base aparafusada com chumbadores, conforme projeto civil e local de instalação.",
    },
    {
        question: "A B&B atende somente Goiânia e Goiás?",
        answer:
            "Não. A fabrica em Goiânia comprova origem e capacidade operacional, mas a estratégia comercial para postes teleconicos e nacional.",
    },
    {
        question: "Quais dados enviar para cotar poste teleconico?",
        answer:
            "Envie modelo desejado, aplicação, altura aproximada, quantidade, cidade e UF, tipo de fixação, acabamento, luminária, prazo e, se houver, desenho ou memorial técnico.",
    },
    {
        question: "Quando usar poste teleconico galvanizado?",
        answer:
            "O poste teleconico galvanizado e indicado quando o projeto exige maior proteção contra corrosão e vida útil em ambiente externo. A definição deve considerar local, memorial, manutenção e acabamento desejado.",
    },
    {
        question: "A B&B e fabricante de postes teleconicos?",
        answer:
            "Sim. A B&B fabrica postes metálicos e teleconicos com orientação para modelo, fixação, acabamento e aplicação, usando Goiânia como prova fabril e atendimento nacional para projetos B2B.",
    },
]

function getSchema() {
    return createSchemaGraph([
        createWebPageSchema({
            url: pageUrl,
            name: "Poste Teleconico",
            description: pageDescription,
        }),
        createBreadcrumbSchema(pageUrl, [
            { name: "Inicio", item: SITE_URL },
            { name: "Produtos", item: `${SITE_URL}/produtos` },
            { name: "Poste Teleconico", item: pageUrl },
        ]),
        createItemListSchema({
            id: `${pageUrl}#modelos`,
            name: "Modelos de poste teleconico",
            items: modelOptions.map((model) => ({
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

export default function PosteTeleconicoPage() {
    return (
        <main className="min-h-screen bg-white text-industrial-950">
            <SchemaOrg id="poste-teleconico-schema" data={getSchema()} />
            <Header />
            <div className="hidden md:block">
                <FloatingWhatsApp message={whatsappMessage} />
            </div>

            <section className="relative overflow-hidden bg-industrial-950 pt-28 md:pt-36">
                <div className="absolute inset-0" aria-hidden="true">
                    <Image
                        src={heroImage}
                        alt=""
                        fill
                        priority
                        className="object-cover opacity-85 md:opacity-100"
                        sizes="100vw"
                        style={{ objectPosition: "center center" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-industrial-950/92 via-industrial-950/58 to-industrial-950/8" />
                    <div className="absolute inset-0 bg-gradient-to-t from-industrial-950/58 via-industrial-950/10 to-transparent" />
                </div>

                <div className="container relative z-10 mx-auto px-4 pb-20 pt-12 md:pb-28">
                    <div className="max-w-4xl">
                        <div className="mb-6 inline-flex items-center gap-3 border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.22em] text-white rounded-md">
                            <Zap className="size-4 text-accent-premium" aria-hidden="true" />
                            Reto, curvo, flangeado ou engastado
                        </div>
                        <h1 className="max-w-4xl text-4xl font-black uppercase leading-[0.95] tracking-tight text-white md:text-6xl lg:text-7xl">
                            Poste Teleconico
                        </h1>
                        <p className="mt-8 max-w-3xl text-base font-medium leading-relaxed text-industrial-200 md:text-xl">
                            Poste teleconico para iluminação pública, avenidas, praças, condomínios, loteamentos,
                            estacionamentos e áreas industriais, com orientação técnica para modelo, fixação, acabamento e
                            orçamento.
                        </p>
                        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                            <WhatsAppLink
                                message={whatsappMessage}
                                className="inline-flex h-14 items-center justify-center gap-3 bg-accent-premium px-7 text-xs font-black uppercase tracking-widest text-industrial-950 transition-colors hover:bg-yellow-300 rounded-lg"
                                aria-label="Solicitar orçamento de poste teleconico pelo WhatsApp"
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
                            Quando usar poste teleconico
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600 md:text-lg">
                            A busca por poste teleconico normalmente já vem de uma necessidade técnica: iluminar uma área,
                            manter padrão urbano, atender memoriais, compatibilizar luminárias e definir fixação antes da
                            compra.
                        </p>
                        <p className="text-base leading-relaxed text-industrial-600 md:text-lg">
                            Esta página organiza a conversa para compras, engenharia e obras: modelo, aplicação, fixação,
                            acabamento, documentos e informações mínimas para um orçamento técnico.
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

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Intenção de busca</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Variações que a página precisa cobrir
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            A SERP de teleconicos mistura fabricante, revenda e produto fechado. A B&B precisa responder
                            as variações principais em uma página tecnicamente completa, sem depender de texto genérico.
                        </p>
                    </div>
                    <div className="overflow-hidden border border-industrial-200 bg-white rounded-2xl">
                        {searchIntentRows.map(([term, answer]) => (
                            <div key={term} className="grid border-b border-industrial-200 last:border-b-0 md:grid-cols-[260px_1fr]">
                                <div className="bg-white px-5 py-4 text-xs font-black uppercase tracking-widest text-industrial-600">
                                    {term}
                                </div>
                                <div className="px-5 py-4 text-sm font-medium leading-relaxed text-industrial-800">
                                    {answer}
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
                            Reto, curvo simples e curvo duplo
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-300">
                            A geometria do poste deve seguir o ambiente, o posicionamento da luminária e o objetivo de
                            iluminação. A B&B orienta a escolha antes da proposta.
                        </p>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {modelOptions.map((model) => (
                            <div key={model.title} className="border border-white/15 bg-white/5 rounded-2xl overflow-hidden">
                                <div className="relative aspect-[4/3] bg-industrial-900">
                                    <Image
                                        src={model.image}
                                        alt={model.title}
                                        fill
                                        className="object-cover"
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

            <section className="py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Linha Urban</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            TR, TCS e TCD na especificação de postes teleconicos
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Em compra técnica, o comprador precisa sair da busca ampla por poste teleconico para uma sigla, um modelo,
                            uma aplicação e uma forma de fixação. Este mapa reduz ambiguidade antes do orçamento.
                        </p>
                    </div>
                    <div className="overflow-hidden border border-industrial-200 rounded-2xl">
                        {productLineRows.map(([code, model, use]) => (
                            <div key={code} className="grid border-b border-industrial-200 last:border-b-0 md:grid-cols-[140px_260px_1fr]">
                                <div className="bg-industrial-50 px-5 py-4 text-xs font-black uppercase tracking-widest text-industrial-700">
                                    {code}
                                </div>
                                <div className="px-5 py-4 text-sm font-black uppercase tracking-widest text-industrial-800">
                                    {model}
                                </div>
                                <div className="px-5 py-4 text-sm font-medium leading-relaxed text-industrial-800">
                                    {use}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <SeoProductGallery
                title="Galeria de poste teleconico"
                description="Imagens usadas para diferenciar o poste teleconico reto, curvo simples e curvo duplo em contextos de via, avenida e rua iluminada."
                images={productGallery}
            />

            <section className="py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Fixação e escolha</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Como transformar demanda em especificação
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Antes de comparar preço, vale confirmar o tipo de uso, o modelo, a fixação e o acabamento.
                            Isso reduz retrabalho entre compras, obra e engenharia.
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
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Norma e briefing</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Critérios para especificar poste teleconico
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            O comprador precisa comparar mais que preço. A especificação correta depende de material,
                            acabamento, norma aplicável, fixação, luminária, altura e ambiente.
                        </p>
                    </div>
                    <div className="overflow-hidden border border-industrial-200 bg-white rounded-2xl">
                        {complianceRows.map(([label, value]) => (
                            <div key={label} className="grid border-b border-industrial-200 last:border-b-0 md:grid-cols-[220px_1fr]">
                                <div className="bg-white px-5 py-4 text-xs font-black uppercase tracking-widest text-industrial-600">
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

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Acabamento</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Galvanizado, pintado ou sob especificação
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            O acabamento deve considerar ambiente, durabilidade esperada, padrão visual, manutenção e
                            memoriais do projeto.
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

            <section className="py-20 md:py-28">
                <div className="container mx-auto px-4">
                    <div className="mb-12 max-w-3xl space-y-5">
                        <SectionLabel>Aplicações</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Onde o poste teleconico entra no cluster B&B
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Esta página aprofunda o produto e distribui o comprador para aplicações, fabricante, hub de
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

            <section className="bg-industrial-950 py-20 text-white md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Downloads</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Datasheets e desenhos para iniciar a conversa técnica
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-300">
                            Use os documentos disponíveis como ponto de partida. A confirmação final de modelo, altura,
                            fixação e acabamento deve acontecer no orçamento técnico.
                        </p>
                    </div>
                    <div className="grid gap-3">
                        {downloadLinks.map((file) => (
                            <TrackedContactLink
                                key={file.href}
                                href={file.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                channel="download"
                                eventSource="produto_poste_teleconico"
                                eventLabel={file.title}
                                extraPayload={{ download_type: "datasheet" }}
                                className="group flex items-center justify-between gap-4 border border-white/10 bg-white/5 p-5 text-sm font-black uppercase tracking-widest text-white transition-colors hover:border-accent-premium rounded-lg"
                            >
                                <span className="inline-flex items-center gap-3">
                                    <Download className="size-5 text-accent-premium" aria-hidden="true" />
                                    {file.title}
                                </span>
                                <ArrowRight className="size-4 shrink-0 text-accent-premium transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </TrackedContactLink>
                        ))}
                        <Link
                            href="/downloads"
                            className="group flex items-center justify-between gap-4 border border-white/10 bg-white/5 p-5 text-sm font-black uppercase tracking-widest text-white transition-colors hover:border-accent-premium rounded-lg"
                        >
                            Ver todos os catálogos
                            <ArrowRight className="size-4 shrink-0 text-accent-premium transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="bg-industrial-50 py-20 md:py-28">
                <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[1fr_1fr] lg:items-start">
                    <div className="space-y-5">
                        <SectionLabel>Perguntas frequentes</SectionLabel>
                        <h2 className="text-3xl font-black uppercase leading-tight md:text-5xl">
                            Duvidas comuns sobre poste teleconico
                        </h2>
                        <p className="text-base leading-relaxed text-industrial-600">
                            Respostas objetivas para compradores que precisam sair da busca genérica e chegar a um
                            briefing técnico.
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
                            Envie o projeto para cotar poste teleconico
                        </h2>
                        <p className="mt-4 max-w-3xl text-base font-bold leading-relaxed text-industrial-800">
                            Informe aplicação, modelo, altura aproximada, quantidade, cidade/UF, fixação, acabamento,
                            luminária e prazo. A equipe B&B organiza a especificação para orçamento.
                        </p>
                    </div>
                    <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                        <WhatsAppLink
                            message={whatsappMessage}
                            className="inline-flex h-14 items-center justify-center gap-3 bg-industrial-950 px-7 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-industrial-800 rounded-lg"
                            aria-label="Falar com especialista sobre poste teleconico"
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
